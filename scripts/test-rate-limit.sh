#!/bin/bash
# Rate-limit verification script for /api/chat
# Sends 21 requests and asserts:
#   - Requests 1-20: NOT rate-limited (any status except 429)
#   - Request 21: rate-limited (429)
# A 500 from the AI backend is acceptable for rate-limit testing purposes
# (it means the request passed rate limiting but the AI call failed).
# Usage: bash scripts/test-rate-limit.sh [base_url]

set -e

BASE_URL="${1:-http://localhost:5000}"
PASS=0
FAIL=0

echo "=== Rate Limit Verification Test ==="
echo "Target: ${BASE_URL}/api/chat"
echo "Expected: requests 1-20 are NOT rate-limited, request 21 returns 429"
echo ""

for i in $(seq 1 21); do
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "${BASE_URL}/api/chat" \
    -H "Content-Type: application/json" \
    -d '{"messages":[{"role":"user","content":"test"}]}')

  if [ "$i" -le 20 ]; then
    if [ "$STATUS" != "429" ]; then
      echo "Request $i: HTTP $STATUS [PASS - not rate-limited]"
      PASS=$((PASS + 1))
    else
      echo "Request $i: HTTP $STATUS [FAIL - should not be rate-limited yet]"
      FAIL=$((FAIL + 1))
    fi
  else
    if [ "$STATUS" = "429" ]; then
      echo "Request $i: HTTP $STATUS [PASS - rate limited]"
      PASS=$((PASS + 1))
    else
      echo "Request $i: HTTP $STATUS [FAIL - expected 429]"
      FAIL=$((FAIL + 1))
    fi
  fi
done

echo ""
echo "=== Results ==="
echo "Passed: $PASS / 21"
echo "Failed: $FAIL / 21"

if [ "$FAIL" -eq 0 ]; then
  echo "VERDICT: ALL TESTS PASSED"
  exit 0
else
  echo "VERDICT: SOME TESTS FAILED"
  exit 1
fi
