import 'package:flutter/material.dart';
import 'package:mobile/core/api/dio_instance.dart';
import 'package:mobile/core/di/service_locator.dart';
import 'package:mobile/features/auth/presentation/login.dart';
import 'package:mobile/features/blog/data/article_service.dart';
import 'package:mobile/features/blog/presentation/article.dart';
import 'package:mobile/features/blog/presentation/article_editor.dart';

import '../data/article_model.dart';

class Articles extends StatefulWidget {
  const Articles({super.key});

  @override
  State<Articles> createState() => _ArticlesState();
}

class _ArticlesState extends State<Articles> {
  late Future<List<ArticleModel>> _articles;

  bool get _isLoggedIn => getIt<DioInstance>().isAuthenticated;

  ArticleService get _service => getIt<ArticleService>();

  @override
  void initState() {
    super.initState();
    _reload();
  }

  void _reload() {
    _articles = _service.getArticles();
  }

  Future<void> _handleSessionAction() async {
    if (!_isLoggedIn) {
      await Navigator.of(context)
          .push(MaterialPageRoute<void>(builder: (_) => const Login()));
      if (mounted) setState(_reload);
      return;
    }

    final shouldLogout = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Log out?'),
        content: const Text(
          'You will need to sign in again to manage articles.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Log out'),
          ),
        ],
      ),
    );
    if (shouldLogout == true && mounted) {
      getIt<DioInstance>().clearAccessToken();
      setState(_reload);
    }
  }

  Future<void> _createArticle() async {
    final article = await Navigator.of(context).push<ArticleModel>(
      MaterialPageRoute(builder: (_) => const ArticleEditor()),
    );
    if (article == null) return;
    await _mutate(
      () =>
          _service.postArticle(title: article.title, content: article.content),
      successMessage: 'Article created',
    );
  }

  Future<void> _editArticle(ArticleModel original) async {
    final article = await Navigator.of(context).push<ArticleModel>(
      MaterialPageRoute(builder: (_) => ArticleEditor(article: original)),
    );
    if (article == null) return;
    await _mutate(
      () => _service.updateArticle(
        id: original.id,
        title: article.title,
        content: article.content,
      ),
      successMessage: 'Article updated',
    );
  }

  Future<void> _deleteArticle(ArticleModel article) async {
    final shouldDelete = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Delete article?'),
        content: Text('“${article.title}” will be permanently deleted.'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
    if (shouldDelete != true) return;
    await _mutate(
      () => _service.deleteArticle(article.id),
      successMessage: 'Article deleted',
    );
  }

  Future<void> _mutate(
    Future<void> Function() operation, {
    required String successMessage,
  }) async {
    try {
      await operation();
      if (!mounted) return;
      setState(_reload);
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(successMessage)));
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(SnackBar(content: Text('Article action failed: $error')));
    }
  }

  @override
  Widget build(BuildContext context) {
    final loggedIn = _isLoggedIn;
    return Scaffold(
      appBar: AppBar(
        title: const Text('Articles'),
        actions: [
          IconButton(
            tooltip: loggedIn ? 'Log out' : 'Log in',
            onPressed: _handleSessionAction,
            icon: Icon(loggedIn ? Icons.logout : Icons.login),
          ),
        ],
      ),
      floatingActionButton: loggedIn
          ? FloatingActionButton(
              onPressed: _createArticle,
              child: const Icon(Icons.add),
            )
          : null,
      body: FutureBuilder<List<ArticleModel>>(
        future: _articles,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return Center(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Text(
                  'Could not load articles\n${snapshot.error}',
                  textAlign: TextAlign.center,
                  style: TextStyle(color: Theme.of(context).colorScheme.error),
                ),
              ),
            );
          }
          final articles = snapshot.data ?? [];
          if (articles.isEmpty) {
            return const Center(child: Text('No articles yet'));
          }

          return ListView.separated(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 96),
            itemCount: articles.length,
            separatorBuilder: (context, index) => const SizedBox(height: 10),
            itemBuilder: (context, index) {
              final article = articles[index];
              return Card(
                margin: EdgeInsets.zero,
                color: Theme.of(context).colorScheme.surface,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(14),
                  side: const BorderSide(color: Color(0xFF414868)),
                ),
                child: ListTile(
                  title: Text(
                    article.title,
                    style: const TextStyle(fontWeight: FontWeight.w600),
                  ),
                  subtitle: Padding(
                    padding: const EdgeInsets.only(top: 6),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          article.content,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(color: Color(0xFFA9B1D6)),
                        ),
                        const SizedBox(height: 6),
                        Wrap(
                          spacing: 12,
                          runSpacing: 4,
                          children: [
                            if (article.postDate != null)
                              Text(
                                MaterialLocalizations.of(
                                  context,
                                ).formatMediumDate(article.postDate!.toLocal()),
                                style: const TextStyle(
                                  color: Color(0xFFA9B1D6),
                                  fontSize: 12,
                                ),
                              ),
                            Text('-'),
                            Text(
                              article.postedBy ?? 'No Author',
                              style: const TextStyle(
                                color: Color(0xFFA9B1D6),
                                fontSize: 12,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  trailing: loggedIn
                      ? PopupMenuButton<String>(
                          onSelected: (action) {
                            if (action == 'edit') _editArticle(article);
                            if (action == 'delete') _deleteArticle(article);
                          },
                          itemBuilder: (context) => const [
                            PopupMenuItem(value: 'edit', child: Text('Edit')),
                            PopupMenuItem(
                              value: 'delete',
                              child: Text('Delete'),
                            ),
                          ],
                        )
                      : null,
                  onTap: () {
                    Navigator.of(context).push(
                      MaterialPageRoute(
                        builder: (context) =>
                            Article(id: article.id, title: article.title),
                      ),
                    );
                  },
                ),
              );
            },
          );
        },
      ),
    );
  }
}
