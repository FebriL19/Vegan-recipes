import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonCard(){
    return(
        <Card className="flex flex-col justify-between">
            <CardHeader className="flex-row gap-4 items-center">
                <Skeleton className="w-12 h-12 rounded-full"/>
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-6 w-32"/>
                    <Skeleton className="h-4 w-24"/>
                </div>
            </CardHeader>
            <CardContent className="flex-1">
                <Skeleton className="h-4 w-full mb-2"/>
                <Skeleton className="h-4 w-full mb-2"/>
                <Skeleton className="h-4 w-3/4 mb-2"/>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Skeleton className="h-10 w-28"/>
                <Skeleton className="h-6 w-16"/>
            </CardFooter>
        </Card>
    )
}