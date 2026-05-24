import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye } from "lucide-react";

export interface RelatedItem {
  slug: string;
  title: string;
  blurb: string;
}

interface Props {
  related: RelatedItem[];
  nextStep: { slug: string; title: string; blurb: string };
}

const RelatedTests = ({ related, nextStep }: Props) => (
  <section className="py-12 bg-medical-light/30 border-t border-border">
    <div className="container mx-auto px-4 space-y-10">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-medical-dark mb-6">Related vision tests</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {related.map((r) => (
            <Link
              key={r.slug}
              to={`/${r.slug}`}
              className="group block bg-background rounded-xl border border-border p-5 hover:border-primary hover:shadow-card transition-all"
            >
              <div className="flex items-center gap-2 mb-2 text-primary">
                <Eye className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Related</span>
              </div>
              <h3 className="font-bold text-medical-dark group-hover:text-primary transition-colors mb-1">{r.title}</h3>
              <p className="text-sm text-muted-foreground">{r.blurb}</p>
            </Link>
          ))}
        </div>
      </div>

      <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-test-prescription/5">
        <CardContent className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider font-semibold text-primary">Next step</p>
            <h3 className="text-xl sm:text-2xl font-bold text-medical-dark">{nextStep.title}</h3>
            <p className="text-sm text-muted-foreground max-w-xl">{nextStep.blurb}</p>
          </div>
          <Button asChild size="lg" className="bg-gradient-to-r from-primary to-test-prescription text-white font-semibold flex-shrink-0">
            <Link to={`/${nextStep.slug}`}>
              Continue <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default RelatedTests;
