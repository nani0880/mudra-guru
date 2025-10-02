import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ArrowLeft } from "lucide-react";

interface ReviewItem {
  text: string;
  rating: number;
  date: string;
}

export const StudentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reviews, setReviews] = useState<ReviewItem[]>([]);

  useEffect(() => {
    if (!id) return;
    try {
      const raw = localStorage.getItem(`student_reviews_${id}`);
      setReviews(raw ? JSON.parse(raw) : []);
    } catch {
      setReviews([]);
    }
  }, [id]);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return Math.round((reviews.reduce((a, r) => a + (r.rating || 0), 0) / reviews.length) * 10) / 10;
  }, [reviews]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">Student Profile</h1>
            <p className="text-muted-foreground">Reviews and feedback shared by mentors</p>
          </div>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Mentor Reviews</CardTitle>
            <CardDescription>
              {reviews.length > 0 ? (
                <span className="flex items-center gap-2">
                  <Badge variant="secondary">{reviews.length} review{reviews.length > 1 ? "s" : ""}</Badge>
                  <span className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" /> {avgRating} avg
                  </span>
                </span>
              ) : (
                "No reviews yet"
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {reviews.length === 0 ? (
              <div className="text-sm text-muted-foreground">Once a mentor shares feedback, it will appear here.</div>
            ) : (
              reviews
                .slice()
                .reverse()
                .map((r, idx) => (
                  <div key={idx} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{r.rating}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{new Date(r.date).toLocaleString()}</span>
                    </div>
                    <p className="text-sm leading-relaxed">{r.text}</p>
                  </div>
                ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentProfile;


