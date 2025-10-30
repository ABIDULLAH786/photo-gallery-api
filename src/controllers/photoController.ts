import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Photo } from "../entities/Photo";
import { s3Client } from "../config/s3Client";
import { Upload } from "@aws-sdk/lib-storage";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { User } from "../entities/User";

export const uploadPhoto = async (req: Request, res: Response) => {
  try {
    const file = (req as any).file;
    const userId = (req as any).userId;
    const title = req.body.title || file.originalname;

    if (!file) return res.status(400).json({ message: "No file uploaded" });

    const bucketName = process.env.AWS_BUCKET_NAME as string;
    const fileName = `${Date.now()}-${file.originalname}`;

    // Upload to S3
    const parallelUpload = new Upload({
      client: s3Client,
      params: {
        Bucket: bucketName,
        Key: fileName,
        Body: file.buffer,
        ContentType: file.mimetype,
      },
    });

    const result = await parallelUpload.done();

    // Store URL in DB
    const photoRepo = AppDataSource.getRepository(Photo);
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOneBy({ id: userId });

    if (!user) return res.status(404).json({ message: "User not found" });

    const photo = photoRepo.create({
      title,
      imageUrl: (result as any).Location,
      user,
    });

    await photoRepo.save(photo);
    res.json({ message: "Photo uploaded", photo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error uploading photo" });
  }
};

export const getPhotos = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const photoRepo = AppDataSource.getRepository(Photo);
    const photos = await photoRepo.find({
      where: { user: { id: userId } },
      order: { uploadedAt: "DESC" },
    });
    res.json(photos);
  } catch (err) {
    res.status(500).json({ message: "Error fetching photos" });
  }
};

export const deletePhoto = async (req: Request, res: Response) => {
  try {
    const photoId = parseInt(req.params.id);
    const userId = (req as any).userId;

    const photoRepo = AppDataSource.getRepository(Photo);
    const photo = await photoRepo.findOne({
      where: { id: photoId, user: { id: userId } },
      relations: ["user"],
    });

    if (!photo) return res.status(404).json({ message: "Photo not found" });

    // Delete from S3
    const bucketName = process.env.AWS_BUCKET_NAME as string;
    const key = photo.imageUrl.split("/").pop()!;

    await s3Client.send(
      new DeleteObjectCommand({
        Bucket: bucketName,
        Key: key,
      })
    );

    await photoRepo.remove(photo);
    res.json({ message: "Photo deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting photo" });
  }
};
