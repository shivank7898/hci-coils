import { Directory, File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as WebBrowser from 'expo-web-browser';
import { Alert, Platform } from 'react-native';

interface DownloadCatalogueParams {
  categoryId?: string;
  sortOrder: 'asc' | 'desc';
  onStart?: () => void;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export const downloadCatalogue = async ({ 
  categoryId, 
  sortOrder,
  onStart,
  onSuccess,
  onError,
}: DownloadCatalogueParams): Promise<void> => {
  try {
    const sortParam = `plength_${sortOrder}`;
    const baseUrl = process.env.EXPO_PUBLIC_BACKEND_URL;
    const categoryParam = categoryId === 'all' || !categoryId ? '' : `category=${categoryId}&`;
    
    // Build download URL with PDF format
    const downloadUrl = `${baseUrl}/ecatalogue_api.php?${categoryParam}sort=${sortParam}&format=pdf`;
    
    const filename = categoryId === 'all' || !categoryId
      ? 'hci-e-catalogue-all.pdf'
      : `hci-e-catalogue-${categoryId}.pdf`;

    // For Android in Expo Go - open in browser which handles PDF download
    if (Platform.OS === 'android') {
      onStart?.();
      
      // Open PDF in browser - Android browser will download the file
      await WebBrowser.openBrowserAsync(downloadUrl);
      
      Alert.alert(
        'Download Started',
        'The PDF catalogue will be downloaded by your browser. Check your Downloads folder.',
        [{ text: 'OK' }]
      );
      
      onSuccess?.();
      return;
    }

    // For iOS - download and share PDF
    const destination = new Directory(Paths.cache, 'catalogues');
    destination.create({ intermediates: true, idempotent: true });

    const existingFile = new File(destination, filename);
    let fileToShare = existingFile;

    if (existingFile.exists) {
      const shouldRedownload = await new Promise<boolean>((resolve) => {
        Alert.alert(
          'PDF Already Downloaded',
          'This catalogue PDF is already available. Do you want to download it again?',
          [
            {
              text: 'Use Existing',
              onPress: () => resolve(false),
            },
            {
              text: 'Re-download',
              style: 'destructive',
              onPress: () => resolve(true),
            },
          ],
          { cancelable: false }
        );
      });

      if (shouldRedownload) {
        onStart?.();
        existingFile.delete();
        
        const output = await File.downloadFileAsync(downloadUrl, destination);
        if (!output.exists) {
          throw new Error('Download failed');
        }

        const finalFile = new File(destination, filename);
        if (output.uri !== finalFile.uri) {
          output.move(finalFile);
        }
        
        fileToShare = finalFile;
      }
    } else {
      onStart?.();
      
      const output = await File.downloadFileAsync(downloadUrl, destination);
      if (!output.exists) {
        throw new Error('Download failed');
      }

      const finalFile = new File(destination, filename);
      if (output.uri !== finalFile.uri) {
        output.move(finalFile);
      }
      
      fileToShare = finalFile;
    }

    // iOS: Use Sharing API for PDF
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileToShare.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Save HCI Catalogue',
        UTI: 'com.adobe.pdf',
      });
      
      onSuccess?.();
    } else {
      throw new Error('Sharing is not available on this device');
    }

  } catch (error) {
    console.error('Catalogue download error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Could not download catalogue';
    onError?.(errorMessage);
    
    Alert.alert(
      'Download Failed',
      errorMessage,
      [{ text: 'OK' }]
    );
  }
};
