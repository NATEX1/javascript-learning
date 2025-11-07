import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { connectDB } from "@/lib/mongodb";
import Lesson from "@/models/Lesson";
import Link from "next/link";
import React from "react";

export default async function Page() {
  await connectDB();

  const lessons = await Lesson.find().sort({ order: 1 });

  return (
    <div className="">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {lessons.map((lesson) => (
          <Link key={lesson._id} href={`/lessons/${lesson._id}`}>
            <Card className="p-0 overflow-hidden cursor-pointer">
              <CardContent className="p-0">
                <img
                  src={
                    lesson.thumbnail ||
                    "https://i.pinimg.com/1200x/17/1e/02/171e0273435d451627c9ec76c4dfcca1.jpg"
                  }
                  alt={lesson.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-3">
                  <CardTitle className="text-base font-semibold line-clamp-1">
                    {lesson.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2 text-sm text-muted-foreground">
                    {lesson.description}
                  </CardDescription>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
