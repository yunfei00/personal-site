import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="py-24 md:py-32">
      <Container className="max-w-3xl">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl">页面不存在</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-base leading-7 text-muted">
              这个地址当前没有对应内容。你可以先回到首页，或者从项目页继续查看站点结构。
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/">返回首页</Button>
              <Button href="/projects" variant="secondary">
                查看项目页
              </Button>
            </div>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
