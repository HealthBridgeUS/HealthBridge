#!/bin/bash
# Rate-limit verification script for /api/chat
# Sends 21 requests and asserts:
#   - Requests 1-20: return HTTP 200 (AI available)
#   - Request 21: return HTTP 429 (rate-limited)
# Usage: bash scripts/test-rate-limit.sh [base_url]

set -e

BASE_URL="${1:-http://localhost:5000}"
PASS=0
FAIL=0

echo "=== Rate Limit Verification Test ==="
echo "Target: ${BASE_URL}/api/chat"
echo "Expected: requests 1-20 return 200, request 21 returns 429"
echo ""

for i in $(seq 1 21); do
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "${BASE_URL}/api/chat" \
    -H "Content-Type: application/json" \
    -d '{"messages":[{"role":"user","content":"test"}]}')

  if [ "$i" -le 20 ]; then
    if [ "$STATUS" = "200" ]; then
      echo "Request $i: HTTP $STATUS [PASS]"
      PASS=$((PASS + 1))
    else
      echo "Request $i: HTTP $STATUS [FAIL - expected 200]"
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
