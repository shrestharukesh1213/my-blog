class LoginResponse {
  const LoginResponse({
    required this.tokenType,
    required this.accessToken,
    required this.expiresIn,
    required this.refreshToken,
  });

  final String tokenType;
  final String accessToken;
  final int expiresIn;
  final String refreshToken;

  factory LoginResponse.fromMap(Map<String, dynamic> map) {
    return LoginResponse(
      tokenType: map['tokenType'] as String,
      accessToken: map['accessToken'] as String,
      expiresIn: (map['expiresIn'] as num).toInt(),
      refreshToken: map['refreshToken'] as String,
    );
  }
}
