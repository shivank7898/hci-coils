import { Directory, File, Paths } from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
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
    const filename = categoryId === 'all' || !categoryId
      ? 'hci-e-catalogue-all.html'
      : `hci-e-catalogue-${categoryId}.html`;
    
    // Create destination directory for catalogues
    const destination = new Directory(Paths.cache, 'catalogues');
    destination.create({ intermediates: true, idempotent: true });

    // Check if file already exists
    const existingFile = new File(destination, filename);
    let fileToShare = existingFile;

    if (existingFile.exists) {
      // Show confirmation dialog (state should NOT be loading yet)
      const shouldRedownload = await new Promise<boolean>((resolve) => {
        Alert.alert(
          'File Already Downloaded',
          'This catalogue is already available. Do you want to download it again?',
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
        // NOW start loading state - user confirmed
        onStart?.();
        
        // Delete existing file to re-download
        existingFile.delete();
        
        // Download new file
        const sortParam = `plength_${sortOrder}`;
        const baseUrl = process.env.EXPO_PUBLIC_BACKEND_URL;
        const categoryParam = categoryId === 'all' || !categoryId ? '' : `category=${categoryId}&`;
        const downloadUrl = `${baseUrl}/ecatalogue_api.php?${categoryParam}sort=${sortParam}&format=html`;

        const output = await File.downloadFileAsync(downloadUrl, destination);

        if (!output.exists) {
          throw new Error('Download failed');
        }

        // Rename if needed
        const finalFile = new File(destination, filename);
        if (output.uri !== finalFile.uri) {
          output.move(finalFile);
        }
        
        fileToShare = finalFile;
      }
    } else {
      // File doesn't exist - start loading and download
      onStart?.();
      
      const sortParam = `plength_${sortOrder}`;
      const baseUrl = process.env.EXPO_PUBLIC_BACKEND_URL;
      const categoryParam = categoryId === 'all' || !categoryId ? '' : `category=${categoryId}&`;
      const downloadUrl = `${baseUrl}/ecatalogue_api.php?${categoryParam}sort=${sortParam}&format=html`;

      const output = await File.downloadFileAsync(downloadUrl, destination);

      if (!output.exists) {
        throw new Error('Download failed');
      }

      // Rename if needed
      const finalFile = new File(destination, filename);
      if (output.uri !== finalFile.uri) {
        output.move(finalFile);
      }
      
      fileToShare = finalFile;
    }

    // Platform-specific save logic
    if (Platform.OS === 'android') {
      // Android: Save to Downloads folder using MediaLibrary
      const { status } = await MediaLibrary.requestPermissionsAsync();
      
      if (status !== 'granted') {
        throw new Error('Storage permission is required to save files');
      }

      // Create asset and save to Downloads
      const asset = await MediaLibrary.createAssetAsync(fileToShare.uri);
      
      // Try to get or create Downloads album
      let album = await MediaLibrary.getAlbumAsync('Download');
      
      if (!album) {
        // Create Download album if it doesn't exist
        await MediaLibrary.createAlbumAsync('Download', asset, false);
      } else {
        // Add to existing Downloads album
        await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
      }

      // Alert.alert(
      //   'Download Complete',
      //   'Catalogue has been saved to your Downloads folder',
      //   [{ text: 'OK' }]
      // );
      
      onSuccess?.();
    } else {
      // iOS: Use Sharing API
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileToShare.uri, {
          mimeType: 'text/html',
          dialogTitle: 'Save HCI Catalogue',
          UTI: 'public.html',
        });
        
        onSuccess?.();
      } else {
        throw new Error('Sharing is not available on this device');
      }
    }

  } catch (error) {
    console.error('Catalogue download error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Could not download catalogue';
    onError?.(errorMessage);
    
    // Show error alert
    Alert.alert(
      'Download Failed',
      errorMessage,
      [{ text: 'OK' }]
    );
  }
};
