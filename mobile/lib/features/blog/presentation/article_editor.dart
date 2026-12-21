import 'package:flutter/material.dart';

import '../data/article_model.dart';

class ArticleEditor extends StatefulWidget {
  const ArticleEditor({super.key, this.article});

  final ArticleModel? article;

  @override
  State<ArticleEditor> createState() => _ArticleEditorState();
}

class _ArticleEditorState extends State<ArticleEditor> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _titleController;
  late final TextEditingController _contentController;

  @override
  void initState() {
    super.initState();
    _titleController = TextEditingController(text: widget.article?.title ?? '');
    _contentController = TextEditingController(
      text: widget.article?.content ?? '',
    );
  }

  @override
  void dispose() {
    _titleController.dispose();
    _contentController.dispose();
    super.dispose();
  }

  InputDecoration _inputDecoration({required String hint, IconData? icon}) {
    final hintColor = Colors.grey.shade600;
    final border = OutlineInputBorder(
      borderRadius: BorderRadius.circular(14),
      borderSide: BorderSide.none,
    );
    return InputDecoration(
      hintText: hint,
      hintStyle: TextStyle(color: hintColor, fontSize: 14),
      prefixIcon: icon != null ? Icon(icon, color: hintColor, size: 20) : null,
      prefixIconConstraints: icon != null
          ? const BoxConstraints(minWidth: 48, minHeight: 48)
          : null,
      filled: true,
      contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
      border: border,
      enabledBorder: border,
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(14),
        borderSide: const BorderSide(color: Colors.black, width: 1.5),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final editing = widget.article != null;
    return Scaffold(
      appBar: AppBar(title: Text(editing ? 'Edit article' : 'New article')),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            const Text('Title'),
            const SizedBox(height: 4),
            TextFormField(
              controller: _titleController,
              decoration: _inputDecoration(
                hint: 'Article title',
                icon: Icons.title,
              ),
              textCapitalization: TextCapitalization.sentences,
              validator: (value) => value == null || value.trim().isEmpty
                  ? 'Enter a title'
                  : null,
            ),
            const SizedBox(height: 16),
            const Text('Content'),
            const SizedBox(height: 4),
            TextFormField(
              controller: _contentController,
              decoration: _inputDecoration(hint: 'Write your article...'),
              textCapitalization: TextCapitalization.sentences,
              minLines: 8,
              maxLines: 16,
              validator: (value) => value == null || value.trim().isEmpty
                  ? 'Enter article content'
                  : null,
            ),
            const SizedBox(height: 24),
            FilledButton(
              onPressed: () {
                if (!_formKey.currentState!.validate()) return;
                Navigator.pop(
                  context,
                  ArticleModel(
                    id: widget.article?.id ?? 0,
                    title: _titleController.text.trim(),
                    content: _contentController.text.trim(),
                  ),
                );
              },
              child: Text(editing ? 'Save changes' : 'Create article'),
            ),
          ],
        ),
      ),
    );
  }
}
