import 'package:get_it/get_it.dart';
import 'package:mobile/core/api/dio_instance.dart';
import 'package:mobile/features/auth/data/auth_service.dart';
import 'package:mobile/features/blog/data/article_service.dart';

final getIt = GetIt.instance;

void setupDependencies() {
  getIt.registerLazySingleton<DioInstance>(() => DioInstance());
  getIt.registerLazySingleton<ArticleService>(
    () => ArticleService(getIt<DioInstance>()),
  );
  getIt.registerLazySingleton<AuthService>(
    () => AuthService(getIt<DioInstance>()),
  );
}
