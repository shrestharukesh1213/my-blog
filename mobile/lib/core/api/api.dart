class Api {
  static String baseUrl = 'https://api.shrestharukesh1213.com.np';

  // Auth related
  static String login = '$baseUrl/auth/login';
  static String refresh = '$baseUrl/auth/refresh';
  static String userInfo = '/';

  // Blog related
  static String articles = '$baseUrl/api/article';

  /// GET, PUT, DELETE work
  static String article(int id) => '$baseUrl/api/article/$id';
}
