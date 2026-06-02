import "dotenv/config";

/**
 * Serviço de OCR para extrair texto de imagens
 * Você pode integrar bibliotecas como:
 * - Tesseract.js (client-side ou Node.js)
 * - Google Cloud Vision API
 * - AWS Textract
 * - Azure Computer Vision
 * - CloudVision
 */

export async function extrairTextoDeImagem(imagemUrl: string): Promise<string> {
  try {
    /**
     * Exemplo com Tesseract.js (você pode instalar: npm install tesseract.js)
     * Descomente o código abaixo e comente o fallback
     */
    
    // import Tesseract from 'tesseract.js';
    // const worker = await Tesseract.createWorker();
    // const result = await worker.recognize(imagemUrl);
    // await worker.terminate();
    // return result.data.text;

    /**
     * Exemplo com Google Cloud Vision API
     * Descomente o código abaixo e configure as credenciais
     */
    
    // import vision from '@google-cloud/vision';
    // const client = new vision.ImageAnnotatorClient();
    // const request = { image: { source: { imageUri: imagemUrl } } };
    // const [result] = await client.textDetection(request);
    // const detections = result.textAnnotations;
    // return detections[0]?.description || '';

    /**
     * FALLBACK: Retorna texto genérico
     * Implemente uma das opções acima para OCR real
     */
    console.warn(
      "OCR não configurado. Configure uma biblioteca de OCR como Tesseract.js ou Google Cloud Vision"
    );

    // Simulação: você pode fazer um parsing simples ou retornar vazio
    return `[Texto extraído de: ${imagemUrl}]\n\nConfigure um serviço de OCR para extrair texto automaticamente.`;
  } catch (error) {
    console.error("Erro ao extrair texto da imagem:", error);
    throw new Error("Falha ao processar OCR: " + (error as Error).message);
  }
}

/**
 * Função para validar URL de imagem
 */
export function validarUrlImagem(url: string): boolean {
  try {
    const urlObj = new URL(url);
    const extensoesValidas = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
    const extensao = urlObj.pathname.toLowerCase();
    return extensoesValidas.some((ext) => extensao.endsWith(ext));
  } catch {
    return false;
  }
}
