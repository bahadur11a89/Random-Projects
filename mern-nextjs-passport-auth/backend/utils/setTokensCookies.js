const setTokensCookies = (res, accessToken, refreshToken, newAccessTokenExp, newRefreshTokenExp) => {
  const accessTokenMaxAge = (newAccessTokenExp - Math.floor(Date.now() / 1000)) * 1000;
  const refreshTokenmaxAge = (newRefreshTokenExp - Math.floor(Date.now() / 1000)) * 1000;

  const isProduction = process.env.NODE_ENV === 'production';

  // Set Cookie for Access Token
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    maxAge: accessTokenMaxAge,
  });

  // Set Cookie for Refresh Token
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    maxAge: refreshTokenmaxAge,
  });

  // Set Cookie for is_auth (readable by client-side JS / Next.js middleware)
  res.cookie('is_auth', 'true', {
    httpOnly: false,
    secure: isProduction,
    sameSite: 'lax',
    maxAge: refreshTokenmaxAge,
  });
}

export default setTokensCookies