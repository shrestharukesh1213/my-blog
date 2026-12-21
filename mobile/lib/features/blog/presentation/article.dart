import 'package:flutter/material.dart';

import '../../../core/di/service_locator.dart';
import '../data/article_model.dart';
import '../data/article_service.dart';

class Article extends StatefulWidget {
  const Article({super.key, required this.id, required this.title});
  final int id;
  final String title;

  @override
  State<Article> createState() => _ArticleState();
}

class _ArticleState extends State<Article> {
  late final Future<ArticleModel> _article;

  @override
  void initState() {
    _article = getIt<ArticleService>().getArticle(widget.id);
    super.initState();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(widget.title)),
      body: FutureBuilder(
        future: _article,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return Center(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Text(
                  'Could not load article\n${snapshot.error}',
                  textAlign: TextAlign.center,
                  style: TextStyle(color: Theme.of(context).colorScheme.error),
                ),
              ),
            );
          }
          final article = snapshot.data;
          if (article == null) {
            return const Center(child: Text('Article not found'));
          }

          return SingleChildScrollView(
            padding: const EdgeInsets.all(16),
            child: SizedBox(
              width: double.infinity,
              child: Card(
                margin: EdgeInsets.zero,
                color: Theme.of(context).colorScheme.surface,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(14),
                  side: const BorderSide(color: Color(0xFF414868)),
                ),
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        article.title,
                        style: Theme.of(context).textTheme.headlineSmall
                            ?.copyWith(
                              color: Theme.of(context).colorScheme.onSurface,
                              fontWeight: FontWeight.w700,
                            ),
                      ),
                      if (article.postedBy != null ||
                          article.postDate != null) ...[
                        const SizedBox(height: 12),
                        Text(
                          [
                            if (article.postedBy != null) article.postedBy!,
                            if (article.postDate != null)
                              MaterialLocalizations.of(
                                context,
                              ).formatMediumDate(article.postDate!.toLocal()),
                          ].join('  ·  '),
                          style: Theme.of(context).textTheme.bodySmall
                              ?.copyWith(color: const Color(0xFF7AA2F7)),
                        ),
                      ],
                      const SizedBox(height: 20),
                      Text(
                        article.content,
                        style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                          color: const Color(0xFFA9B1D6),
                          height: 1.65,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}
