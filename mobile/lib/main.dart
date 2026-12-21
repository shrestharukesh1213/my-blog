import 'package:flutter/material.dart';
import 'package:mobile/core/di/service_locator.dart';
import 'package:mobile/features/blog/presentation/articles.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  setupDependencies();
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    const background = Color(0xFF24283B);
    const surface = Color(0xFF1F2335);
    const foreground = Color(0xFFC0CAF5);
    const blue = Color(0xFF7AA2F7);

    return MaterialApp(
      title: 'Articles',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        fontFamily: 'IoskeleyMono',
        colorScheme: const ColorScheme.dark(
          primary: blue,
          onPrimary: background,
          secondary: Color(0xFF7DCFFF),
          onSecondary: background,
          surface: surface,
          onSurface: foreground,
          error: Color(0xFFF7768E),
          onError: background,
        ),
        scaffoldBackgroundColor: background,
        appBarTheme: const AppBarTheme(
          backgroundColor: background,
          foregroundColor: foreground,
          surfaceTintColor: Colors.transparent,
          elevation: 0,
          centerTitle: true,
        ),
        listTileTheme: const ListTileThemeData(
          tileColor: surface,
          textColor: foreground,
          iconColor: blue,
          contentPadding: EdgeInsets.symmetric(horizontal: 18, vertical: 8),
        ),
        dividerColor: Color(0xFF414868),
        progressIndicatorTheme: const ProgressIndicatorThemeData(color: blue),
      ),
      home: const Articles(),
    );
  }
}
