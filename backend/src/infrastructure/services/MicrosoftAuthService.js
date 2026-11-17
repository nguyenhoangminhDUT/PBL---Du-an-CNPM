/**
 * PBL3: Microsoft Entra ID (Azure AD) & Microsoft Graph API Service
 * Xử lý xác thực OAuth 2.0 Authorization Code Flow với Microsoft Identity Platform (login.microsoftonline.com)
 * Lấy thông tin tài khoản Microsoft Teams / Office 365 sinh viên và giảng viên từ Microsoft Graph.
 */

class MicrosoftAuthService {
  constructor() {
    this.clientId = process.env.MICROSOFT_CLIENT_ID || '';
    this.clientSecret = process.env.MICROSOFT_CLIENT_SECRET || '';
    this.tenantId = process.env.MICROSOFT_TENANT_ID || 'organizations'; // 'organizations' tối ưu cho tài khoản trường học DUT
    this.authority = `https://login.microsoftonline.com/${this.tenantId}`;
    this.graphEndpoint = 'https://graph.microsoft.com/v1.0/me';
  }

  isConfigured() {
    return Boolean(this.clientId);
  }

  /**
   * Sinh URL chuyển hướng trực tiếp đến trang đăng nhập chính chủ của Microsoft
   */
  getLoginUrl({ redirectUri, state = 'dutquiz_auth_state' }) {
    if (!this.clientId) {
      throw new Error('Chưa cấu hình MICROSOFT_CLIENT_ID trong backend/.env. Vui lòng đăng ký ứng dụng trên Azure Portal (portal.azure.com) để lấy Client ID.');
    }

    const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
    const params = new URLSearchParams({
      client_id: this.clientId,
      response_type: 'code id_token',
      redirect_uri: redirectUri,
      response_mode: 'fragment',
      scope: 'openid profile email User.Read',
      state: state,
      nonce: nonce,
      prompt: 'select_account' // Cho phép chọn tài khoản Teams / Trường cấp nếu đang đăng nhập nhiều tài khoản
    });

    return `${this.authority}/oauth2/v2.0/authorize?${params.toString()}`;
  }

  /**
   * Đổi Authorization Code lấy Access Token từ Microsoft và truy vấn Microsoft Graph
   */
  async exchangeCodeForUser({ code, redirectUri }) {
    if (!this.clientId) {
      throw new Error('Chưa cấu hình MICROSOFT_CLIENT_ID trong backend/.env');
    }

    const tokenUrl = `${this.authority}/oauth2/v2.0/token`;
    const bodyParams = new URLSearchParams({
      client_id: this.clientId,
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: redirectUri,
      scope: 'openid profile email User.Read'
    });

    if (this.clientSecret) {
      bodyParams.append('client_secret', this.clientSecret);
    }

    // 1. Gọi Microsoft Token Endpoint
    const tokenRes = await fetch(tokenUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: bodyParams.toString()
    });

    if (!tokenRes.ok) {
      const errText = await tokenRes.text();
      console.error('[MicrosoftAuthService] Token Error:', errText);
      throw new Error(`Xác thực mã với Microsoft thất bại (${tokenRes.status}): ${errText}`);
    }

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    // 2. Gọi Microsoft Graph API để lấy thông tin hồ sơ chính chủ của người dùng
    const graphRes = await fetch(this.graphEndpoint, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (!graphRes.ok) {
      const graphErr = await graphRes.text();
      console.error('[MicrosoftAuthService] Graph API Error:', graphErr);
      throw new Error(`Không thể lấy hồ sơ người dùng từ Microsoft Graph API (${graphRes.status})`);
    }

    const profile = await graphRes.json();

    const userEmail = profile.mail || profile.userPrincipalName || '';
    const displayName = profile.displayName || profile.givenName || userEmail.split('@')[0];

    return {
      microsoftId: profile.id,
      email: userEmail.toLowerCase().trim(),
      name: displayName,
      jobTitle: profile.jobTitle || ''
    };
  }
}

module.exports = new MicrosoftAuthService();
