import { Layout } from "@/components/Layout";
import { Construction } from "lucide-react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function ComingSoon() {
  return (
    <Layout>
      <div className="container flex flex-col items-center justify-center py-24 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
          <Construction className="h-8 w-8 text-muted-foreground" />
        </div>
        <h1 className="mb-2 text-2xl font-bold text-foreground">Coming Soon</h1>
        <p className="mb-6 text-muted-foreground">This tool is under development. Check back soon!</p>
        <Button asChild>
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </Layout>
  );
}
