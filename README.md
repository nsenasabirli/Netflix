# Netflix Clone (React Native + Expo)

Bu proje, Expo ile başlatılmış basit bir Netflix benzeri uygulama iskeletidir. Alt sekmeler (Home, Search, My List) ve bir detay sayfası içerir.

## Kurulum ve Çalıştırma

```bash
npm install
npm run ios      # iOS Simülatör
npm run android  # Android Emülatör
npm run web      # Web
```

## Klasör Yapısı
```
src/
  screens/
    HomeScreen.tsx
    SearchScreen.tsx
    MyListScreen.tsx
    DetailsScreen.tsx
```

## Notlar
- Navigasyon: Bottom Tabs + Native Stack
- Tema: Koyu arka plan, Netflix kırmızısı vurgu
- Sonraki adımlar: Hero/Row/Poster bileşenleri, mock veri, `expo-av` ile oynatıcı
