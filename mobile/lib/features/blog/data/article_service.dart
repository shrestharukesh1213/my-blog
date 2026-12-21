import 'dart:developer';

import 'package:mobile/core/api/api.dart';
import 'package:mobile/features/blog/data/article_model.dart';

import '../../../core/api/dio_instance.dart';

class ArticleService {
  ArticleService(this.dio);
  final DioInstance dio;

  Future<List<ArticleModel>> getArticles() async {
    final response = await dio.getRequest(url: Api.articles);
    final List<dynamic> articleList = response.data;
    return articleList.map((e) => ArticleModel.fromMap(e)).toList();
  }

  Future<ArticleModel> getArticle(int id) async {
    final response = await dio.getRequest(url: Api.article(id));
    return ArticleModel.fromMap(Map<String, dynamic>.from(response.data));
  }

  Future<void> postArticle({
    required String title,
    required String content,
  }) async {
    final postedBy = dio.currentUserEmail;
    if (postedBy == null) {
      throw StateError('Log in before creating an article.');
    }
    final response = await dio.postRequest(
      url: Api.articles,
      data: {
        'title': title,
        'content': content,
        'postedBy': postedBy,
        'postDate': DateTime.now().toUtc().toIso8601String(),
      },
    );
    log('Created article: ${response.statusCode}');
  }

  Future<void> updateArticle({
    required int id,
    required String title,
    required String content,
  }) async {
    final response = await dio.putRequest(
      url: Api.article(id),
      data: {'title': title, 'content': content},
    );
    log('Updated article: ${response.statusCode}');
  }

  Future<void> deleteArticle(int id) async {
    final response = await dio.deleteRequest(url: Api.article(id));
    log('Deleted article: ${response.statusCode}');
  }
}
