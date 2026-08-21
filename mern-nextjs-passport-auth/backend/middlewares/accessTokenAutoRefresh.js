// This middleware will set Authorization Header and will refresh access token on expire
// if we use this middleware we won't have to explicitly make request to refresh-token api url

import refreshAccessToken from "../utils/refreshAccessToken.js";
import isTokenExpired from "../utils/isTokenExpired.js";
import setTokensCookies from "../utils/setTokensCookies.js";
const accessTokenAutoRefresh = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (accessToken && !isTokenExpired(accessToken)) {
      // Add the valid access token to the Authorization header
      req.headers['authorization'] = `Bearer ${accessToken}`;
    } else {
      // Access token is missing or expired, attempt to get a new access token using refresh token
      const refreshToken = req.cookies.refreshToken;
      if (!refreshToken) {
        throw new Error('Refresh token is missing');
      }

      // Refresh tokens
      const { newAccessToken, newRefreshToken, newAccessTokenExp, newRefreshTokenExp } = await refreshAccessToken(req, res);

      // Set new tokens in cookies
      setTokensCookies(res, newAccessToken, newRefreshToken, newAccessTokenExp, newRefreshTokenExp);

      // Add the new access token to the Authorization header
      req.headers['authorization'] = `Bearer ${newAccessToken}`;
    }
    next();
  } catch (error) {
    console.error('Error adding access token to header:', error.message);
    // Handle the error, such as returning an error response or redirecting to the login page
    res.status(401).json({ error: 'Unauthorized', message: 'Access token is missing or invalid' });
  }
}

export default accessTokenAutoRefresh;