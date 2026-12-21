import 'dart:convert';

class ArticleModel {
  final int id;
  final String title;
  final String content;
  final DateTime? postDate;
  final String? postedBy;

  ArticleModel({
    required this.id,
    required this.title,
    required this.content,
    this.postDate,
    this.postedBy,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'title': title,
      'content': content,
      if (postDate != null) 'postDate': postDate!.toIso8601String(),
      if (postedBy != null) 'postedBy': postedBy,
    };
  }

  factory ArticleModel.fromMap(Map<String, dynamic> map) {
    return ArticleModel(
      id: (map['id'] as num).toInt(),
      title: map['title'] as String? ?? '',
      content: map['content'] as String? ?? '',
      postDate: map['postDate'] == null
          ? null
          : DateTime.tryParse(map['postDate'].toString()),
      postedBy: map['postedBy'] as String?,
    );
  }
  String toJson() => json.encode(toMap());
  factory ArticleModel.fromJson(String source) =>
      ArticleModel.fromMap(json.decode(source));
}
