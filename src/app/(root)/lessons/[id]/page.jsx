import { connectDB } from "@/lib/mongodb";
import LessonVideoPlay from "./video-player";
import Lesson from "@/models/Lesson";

export default async function Page({ params }) {
  connectDB();

  const { id } = await params;
  const lesson = await Lesson.findById(id);

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-semibold">Lesson {lesson.order}: {lesson.title}</h1>
      <LessonVideoPlay src={lesson.videoUrl} />
      <div className="rounded bg-secondary p-4">
        <h6 className="font-bold">Description: </h6>
        <p>
          {lesson.description}
        </p>
      </div>
    </div>
  );
}
