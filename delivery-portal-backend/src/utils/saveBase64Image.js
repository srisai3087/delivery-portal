import fs from 'fs';
import path from 'path';

export default async function saveBase64Image(base64String, uploadDir='src/uploads') {
  if(!base64String) return null;
  const matches = base64String.match(/^data:(image\/\w+);base64,(.+)$/);
  if(!matches) throw new Error('Invalid base64 image string');
  const ext = matches[1].split('/')[1];
  const data = matches[2];
  if(!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
  const fileName = `img_${Date.now()}.${ext}`;
  const filePath = path.join(uploadDir, fileName);
  fs.writeFileSync(filePath, Buffer.from(data,'base64'));
  return filePath;
}
