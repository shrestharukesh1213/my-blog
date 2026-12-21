import 'package:dio/dio.dart';

import 'api.dart';

class DioInstance {
  DioInstance({Dio? dio})
    : _dio =
          dio ??
          Dio(
            BaseOptions(
              sendTimeout: const Duration(seconds: 10),
              connectTimeout: const Duration(seconds: 10),
              receiveTimeout: const Duration(seconds: 15),
              headers: {
                'Accept': 'application/json',
                'content-Type': 'application/json',
              },
            ),
          ) {
    _dio.interceptors.add(
      InterceptorsWrapper(
        onError: (error, handler) async {
          final request = error.requestOptions;
          if (error.response?.statusCode != 401 ||
              request.extra['retriedAfterRefresh'] == true ||
              request.path == Api.refresh ||
              _refreshToken == null) {
            handler.next(error);
            return;
          }

          try {
            await _refreshSession();
            request
              ..headers['Authorization'] = _authorizationHeader
              ..extra['retriedAfterRefresh'] = true;
            handler.resolve(await _dio.fetch<dynamic>(request));
          } on DioException catch (refreshError) {
            clearAccessToken();
            handler.next(refreshError);
          } catch (_) {
            clearAccessToken();
            handler.next(error);
          }
        },
      ),
    );
  }

  final Dio _dio;
  String? _authorizationHeader;
  String? _refreshToken;
  String? _currentUserEmail;
  Future<void>? _refreshing;

  bool get isAuthenticated => _refreshToken != null;
  String? get currentUserEmail => _currentUserEmail;

  void setTokens({
    required String tokenType,
    required String accessToken,
    required String refreshToken,
    String? userEmail,
  }) {
    _authorizationHeader = '$tokenType $accessToken';
    _refreshToken = refreshToken;
    if (userEmail != null) _currentUserEmail = userEmail;
    _dio.options.headers['Authorization'] = _authorizationHeader;
  }

  void clearAccessToken() {
    _authorizationHeader = null;
    _refreshToken = null;
    _currentUserEmail = null;
    _dio.options.headers.remove('Authorization');
  }

  Future<void> _refreshSession() {
    return _refreshing ??= _requestNewTokens().whenComplete(() {
      _refreshing = null;
    });
  }

  Future<void> _requestNewTokens() async {
    final currentRefreshToken = _refreshToken;
    if (currentRefreshToken == null) {
      throw StateError('No refresh token is available.');
    }

    final response = await _dio.post<Map<String, dynamic>>(
      Api.refresh,
      data: {'refreshToken': currentRefreshToken},
      options: Options(
        headers: {'Authorization': null},
        extra: {'retriedAfterRefresh': true},
      ),
    );
    final data = Map<String, dynamic>.from(response.data!);
    setTokens(
      tokenType: data['tokenType'] as String,
      accessToken: data['accessToken'] as String,
      refreshToken: data['refreshToken'] as String,
    );
  }

  Future<Response<T>> getRequest<T>({
    required String url,
    Map<String, dynamic>? queryParameters,
    dynamic data,
    Options? options,
    CancelToken? cancelToken,
  }) => _dio.get<T>(
    url,
    data: data,
    queryParameters: queryParameters,
    options: options,
    cancelToken: cancelToken,
  );

  Future<Response<T>> postRequest<T>({
    required String url,
    Map<String, dynamic>? queryParameters,
    dynamic data,
    Options? options,
    CancelToken? cancelToken,
  }) => _dio.post<T>(
    url,
    data: data,
    queryParameters: queryParameters,
    options: options,
    cancelToken: cancelToken,
  );

  Future<Response<T>> putRequest<T>({
    required String url,
    Map<String, dynamic>? queryParameters,
    dynamic data,
    Options? options,
    CancelToken? cancelToken,
  }) => _dio.put<T>(
    url,
    data: data,
    queryParameters: queryParameters,
    options: options,
    cancelToken: cancelToken,
  );

  Future<Response<T>> deleteRequest<T>({
    required String url,
    Map<String, dynamic>? queryParameters,
    dynamic data,
    Options? options,
    CancelToken? cancelToken,
  }) => _dio.delete<T>(
    url,
    data: data,
    queryParameters: queryParameters,
    options: options,
    cancelToken: cancelToken,
  );
}
