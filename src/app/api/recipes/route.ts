import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function GET() {
  try {
    const dataFilePath = path.join(process.cwd(), "_data", "db.json");
    const fileContent = await fs.readFile(dataFilePath, "utf-8");
    const parsed = JSON.parse(fileContent) as { recipes: unknown };
    return NextResponse.json(parsed.recipes);
  } catch (error) {
    return NextResponse.json({ message: "Failed to load recipes" }, { status: 500 });
  }
}

export const runtime = "nodejs";



