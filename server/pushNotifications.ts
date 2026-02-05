// Push Notification Service for iOS (APNs)
// Requires APNs key file (.p8) to be set up in environment

import apn from 'apn';

let apnProvider: apn.Provider | null = null;

// Initialize APNs provider - requires:
// - APNS_KEY_ID: Your APNs Key ID
// - APNS_TEAM_ID: Your Apple Developer Team ID  
// - APNS_KEY_PATH: Path to your .p8 key file (or APNS_KEY for the key content)
// - APNS_BUNDLE_ID: Your app's bundle identifier
function getApnProvider(): apn.Provider | null {
  if (apnProvider) return apnProvider;
  
  const keyId = process.env.APNS_KEY_ID;
  const teamId = process.env.APNS_TEAM_ID;
  const bundleId = process.env.APNS_BUNDLE_ID;
  const keyContent = process.env.APNS_KEY; // Base64 encoded .p8 key content
  
  if (!keyId || !teamId || !bundleId || !keyContent) {
    console.warn('APNs credentials not configured. Push notifications disabled.');
    console.warn('Required env vars: APNS_KEY_ID, APNS_TEAM_ID, APNS_BUNDLE_ID, APNS_KEY');
    return null;
  }
  
  try {
    // Decode base64 key content
    const key = Buffer.from(keyContent, 'base64').toString('utf8');
    
    apnProvider = new apn.Provider({
      token: {
        key: key,
        keyId: keyId,
        teamId: teamId,
      },
      production: process.env.NODE_ENV === 'production', // Use production APNs in production
    });
    
    console.log('APNs provider initialized successfully');
    return apnProvider;
  } catch (error) {
    console.error('Failed to initialize APNs provider:', error);
    return null;
  }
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
