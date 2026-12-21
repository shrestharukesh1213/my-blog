import 'package:mobile/core/api/api.dart';
import 'package:mobile/core/api/dio_instance.dart';

import 'login_response.dart';

class AuthService {
  AuthService(this.dio);
  final DioInstance dio;

  Future<LoginResponse> login({
    required String email,
    required String password,
  }) async {
    final response = await dio.postRequest(
      url: Api.login,
      data: {'email': email, 'password': password},
    );
    final loginResponse = LoginResponse.fromMap(
      Map<String, dynamic>.from(response.data),
    );
    dio.setTokens(
      tokenType: loginResponse.tokenType,
      accessToken: loginResponse.accessToken,
      refreshToken: loginResponse.refreshToken,
      userEmail: email,
    );
    return loginResponse;
  }
}
