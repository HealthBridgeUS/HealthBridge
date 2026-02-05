// Push Notification Service for iOS (APNs)
// Supports both certificate-based (.p12) and token-based (.p8) authentication

import apn from 'apn';

let apnProvider: apn.Provider | null = null;

// Initialize APNs provider
// Certificate-based auth (preferred): APNS_CERT (base64 .p12), APNS_CERT_PASSPHRASE (optional), APNS_BUNDLE_ID
// Token-based auth: APNS_KEY_ID, APNS_TEAM_ID, APNS_KEY (base64 .p8), APNS_BUNDLE_ID
function getApnProvider(): apn.Provider | null {
  if (apnProvider) return apnProvider;
  
  const bundleId = process.env.APNS_BUNDLE_ID;
  const certContent = process.env.APNS_CERT; // Base64 encoded .p12 certificate
  const certPassphrase = process.env.APNS_CERT_PASSPHRASE || ''; // Optional passphrase
  const keyId = process.env.APNS_KEY_ID;
  const teamId = process.env.APNS_TEAM_ID;
  const keyContent = process.env.APNS_KEY; // Base64 encoded .p8 key content
  
  if (!bundleId) {
    console.warn('APNS_BUNDLE_ID not configured. Push notifications disabled.');
    return null;
  }
  
  try {
    // Try certificate-based authentication first (using .p12)
    if (certContent) {
      const pfx = Buffer.from(certContent, 'base64');
      
      apnProvider = new apn.Provider({
        pfx: pfx,
        passphrase: certPassphrase,
        production: process.env.NODE_ENV === 'production',
      });
      
      console.log('APNs provider initialized with certificate authentication');
      return apnProvider;
    }
    
    // Fall back to token-based authentication (using .p8)
    if (keyId && teamId && keyContent) {
      const key = Buffer.from(keyContent, 'base64').toString('utf8');
      
      apnProvider = new apn.Provider({
        token: {
          key: key,
          keyId: keyId,
          teamId: teamId,
        },
        production: process.env.NODE_ENV === 'production',
      });
      
      console.log('APNs provider initialized with token authentication');
      return apnProvider;
    }
    
    console.warn('APNs credentials not configured. Push notifications disabled.');
    console.warn('Required: APNS_BUNDLE_ID + (APNS_CERT or APNS_KEY_ID/APNS_TEAM_ID/APNS_KEY)');
    return null;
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
