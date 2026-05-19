import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { TrendingUp, DollarSign, Clock, Zap, Target, Shield } from "lucide-react";

const KeyAchievements = () => {
  const achievements = [
    {
      title: "99.9% Platform Uptime",
      description: "Architected AWS active-passive failover using Route 53, ALB health checks, and RDS Multi-AZ, cutting unplanned downtime by ~80% across 10+ SaaS workloads.",
      icon: <TrendingUp className="w-8 h-8" />,
      company: "LTIMindtree",
      category: "Reliability",
      gradient: "from-green-500 to-emerald-500",
      metrics: ["99.9% Uptime", "~80% Downtime Reduction", "10+ SaaS Workloads"]
    },
    {
      title: "~$18K/Year Cloud Cost Saved",
      description: "Right-sized EC2 via Compute Optimiser, converted on-demand to Reserved Instances, applied S3 Intelligent-Tiering, and removed orphaned EBS/NAT resources across 3 accounts.",
      icon: <DollarSign className="w-8 h-8" />,
      company: "LTIMindtree",
      category: "Cost Optimization",
      gradient: "from-blue-500 to-cyan-500",
      metrics: ["$18K/Year Saved", "3 AWS Accounts", "Reserved Instances"]
    },
    {
      title: "Provisioning: 3 Days → 2 Hours",
      description: "Built 20+ composable Terraform modules with S3 remote state, DynamoDB locking, and Atlantis for PR-based plan/apply across Dev/Test/Prod.",
      icon: <Clock className="w-8 h-8" />,
      company: "LTIMindtree",
      category: "Infrastructure as Code",
      gradient: "from-purple-500 to-pink-500",
      metrics: ["20+ Terraform Modules", "Atlantis PR Workflow", "Dev/Test/Prod Environments"]
    },
    {
      title: "30% CI/CD Throughput Improvement",
      description: "Re-architected Jenkins/GitHub Actions with parallelised stages, Docker layer caching, and blue-green deploys via CodeDeploy, reducing deployment time and change failure rate.",
      icon: <Zap className="w-8 h-8" />,
      company: "LTIMindtree",
      category: "Pipeline Engineering",
      gradient: "from-orange-500 to-red-500",
      metrics: ["30% Faster Deploys", "Blue-Green Deployment", "Docker Layer Caching"]
    },
    {
      title: "~50% Faster Anomaly Detection",
      description: "Instrumented 10+ services with Prometheus custom metrics, Grafana SLI dashboards, and ELK alerting, shifting from ticket-driven to proactive incident management.",
      icon: <Target className="w-8 h-8" />,
      company: "LTIMindtree",
      category: "Observability",
      gradient: "from-indigo-500 to-blue-500",
      metrics: ["10+ Services Monitored", "Grafana SLI Dashboards", "Proactive Alerting"]
    },
    {
      title: "Security Hardened Across 3 AWS Accounts",
      description: "Enforced least-privilege IAM + SCPs, rotated secrets via Secrets Manager, enabled GuardDuty, eliminating 4 critical audit findings.",
      icon: <Shield className="w-8 h-8" />,
      company: "LTIMindtree",
      category: "Cloud Security",
      gradient: "from-teal-500 to-green-500",
      metrics: ["4 Audit Findings Eliminated", "IAM Least-Privilege", "GuardDuty Enabled"]
    }
  ];

  const getGradientClasses = (gradient: string) => {
    return `bg-gradient-to-br ${gradient}`;
  };

  return (
    <section id="achievements" className="py-24 px-4 bg-gray-900">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Key <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Measurable impact delivered through cloud infrastructure optimization, cost reduction, and security hardening.
          </p>
        </div>

        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {achievements.map((achievement, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all group overflow-hidden h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-xl ${getGradientClasses(achievement.gradient)} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {achievement.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {achievement.company}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-gradient transition-colors">
                            {achievement.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {achievement.description}
                      </p>

                      {/* Key Metrics */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-foreground">Key Metrics</h4>
                        <div className="flex flex-wrap gap-2">
                          {achievement.metrics.map((metric, metricIndex) => (
                            <Badge key={metricIndex} variant="outline" className="text-xs">
                              {metric}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 md:left-4" />
            <CarouselNext className="right-2 md:right-4" />
          </Carousel>
          
          {/* Mobile Navigation Dots */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {achievements.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-muted-foreground/30"
              />
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16">
          <Card className="card-gradient border-primary/20 shadow-elevated">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
                  <div className="text-sm text-muted-foreground">Platform Uptime</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">$18K</div>
                  <div className="text-sm text-muted-foreground">Annual Cost Savings</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">30%</div>
                  <div className="text-sm text-muted-foreground">Faster Deployments</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">65%</div>
                  <div className="text-sm text-muted-foreground">Fewer Pod Restarts</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default KeyAchievements;
