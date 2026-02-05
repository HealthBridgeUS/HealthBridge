// Push Notification Service for iOS (APNs)
// Supports both certificate-based and token-based auth.
//
// Certificate mode (use if you created an APNs cert in Certificates, Identifiers & Profiles):
//   APNS_CERT  — base64-encoded .p12 file
//   APNS_CERT_PASSWORD — password you set when exporting the .p12 (can be empty string)
//   APNS_BUNDLE_ID — your app's bundle identifier
//
// Token mode (use if you created a .p8 key):
//   APNS_KEY       — base64-encoded .p8 file content
//   APNS_KEY_ID    — Key ID from App Store Connect
//   APNS_TEAM_ID   — your Apple Developer Team ID
//   APNS_BUNDLE_ID — your app's bundle identifier

import apn from 'apn';

let apnProvider: apn.Provider | null = null;

function getApnProvider(): apn.Provider | null {
  if (apnProvider) return apnProvider;

  const bundleId = process.env.APNS_BUNDLE_ID;
  if (!bundleId) {
    console.warn('APNs not configured: APNS_BUNDLE_ID is missing.');
    return null;
  }

  const isProduction = process.env.NODE_ENV === 'production';

  // --- Certificate-based auth (preferred if you have a .p12) ---
  const certB64 = process.env.APNS_CERT;
  if (certB64) {
    try {
      const certBuffer = Buffer.from(certB64, 'base64');
      const password = process.env.APNS_CERT_PASSWORD || '';

      apnProvider = new apn.Provider({
        pfx: certBuffer,
        passphrase: password,
        production: isProduction,
      });

      console.log('APNs provider initialized (certificate mode)');
      return apnProvider;
    } catch (error) {
      console.error('Failed to initialize APNs provider (certificate mode):', error);
      return null;
    }
  }

  // --- Token-based auth (fallback if .p8 key is provided) ---
  const keyContent = process.env.APNS_KEY;
  const keyId = process.env.APNS_KEY_ID;
  const teamId = process.env.APNS_TEAM_ID;

  if (keyContent && keyId && teamId) {
    try {
      const key = Buffer.from(keyContent, 'base64').toString('utf8');

      apnProvider = new apn.Provider({
        token: {
          key: key,
          keyId: keyId,
          teamId: teamId,
        },
        production: isProduction,
      });

      console.log('APNs provider initialized (token mode)');
      return apnProvider;
    } catch (error) {
      console.error('Failed to initialize APNs provider (token mode):', error);
      return null;
    }
  }

  console.warn('APNs not configured. Set either APNS_CERT or (APNS_KEY + APNS_KEY_ID + APNS_TEAM_ID).');
  return null;
}

export interface PushNotificationPayload {
  title: string;
  body: string;
  data?: Record<string, string>;
  badge?: number;
  sound?: string;
}

export interface PushNotificationResult {
  sent: number;
  failed: number;
  errors: string[];
}

// Send push notification to a single device
export async function sendPushNotification(
  deviceToken: string,
  payload: PushNotificationPayload
): Promise<boolean> {
  const provider = getApnProvider();

  if (!provider) {
    console.log('Push notification skipped (APNs not configured):', payload.title);
    return false;
  }

  const bundleId = process.env.APNS_BUNDLE_ID!;

  const notification = new apn.Notification();
  notification.alert = {
    title: payload.title,
    body: payload.body,
  };
  notification.topic = bundleId;
  notification.badge = payload.badge;
  notification.sound = payload.sound || 'default';
  notification.payload = payload.data || {};

  try {
    const result = await provider.send(notification, deviceToken);

    if (result.failed.length > 0) {
      console.error('Push notification failed:', result.failed[0].response);
      return false;
    }

    console.log('Push notification sent successfully to:', deviceToken.substring(0, 10) + '...');
    return true;
  } catch (error) {
    console.error('Error sending push notification:', error);
    return false;
  }
}

// Send push notification to multiple devices
export async function sendPushNotificationToMultiple(
  deviceTokens: string[],
  payload: PushNotificationPayload
): Promise<PushNotificationResult> {
  const result: PushNotificationResult = { sent: 0, failed: 0, errors: [] };

  const provider = getApnProvider();

  if (!provider) {
    console.log('Push notifications skipped (APNs not configured):', payload.title);
    result.errors.push('APNs not configured');
    result.failed = deviceTokens.length;
    return result;
  }

  const bundleId = process.env.APNS_BUNDLE_ID!;

  const notification = new apn.Notification();
  notification.alert = {
    title: payload.title,
    body: payload.body,
  };
  notification.topic = bundleId;
  notification.badge = payload.badge;
  notification.sound = payload.sound || 'default';
  notification.payload = payload.data || {};

  try {
    const apnResult = await provider.send(notification, deviceTokens);

    result.sent = apnResult.sent.length;
    result.failed = apnResult.failed.length;

    for (const failure of apnResult.failed) {
      result.errors.push(`${failure.device}: ${failure.response?.reason || 'Unknown error'}`);
    }

    console.log(`Push notifications: ${result.sent} sent, ${result.failed} failed`);
    return result;
  } catch (error) {
    console.error('Error sending push notifications:', error);
    result.failed = deviceTokens.length;
    result.errors.push(error instanceof Error ? error.message : 'Unknown error');
    return result;
  }
}

// Send newsletter notification to all registered devices
export async function sendNewsletterPushNotification(
  deviceTokens: string[],
  newsletterTitle: string,
  newsletterSummary: string
): Promise<PushNotificationResult> {
  return sendPushNotificationToMultiple(deviceTokens, {
    title: `New from HealthBridge: ${newsletterTitle}`,
    body: newsletterSummary.substring(0, 100) + (newsletterSummary.length > 100 ? '...' : ''),
    data: {
      type: 'newsletter',
      action: 'open_newsletter',
    },
    sound: 'default',
  });
}

// Cleanup on shutdown
export function shutdownApnProvider(): void {
  if (apnProvider) {
    apnProvider.shutdown();
    apnProvider = null;
  }
}
