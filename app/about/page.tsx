import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, MapPin, GraduationCap } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">About Me</h1>
          <p className="text-xl text-gray-600">Passionate about leveraging AI for healthcare innovation</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <Card className="md:col-span-1">
            <CardHeader className="text-center">
              <Avatar className="h-32 w-32 mx-auto mb-4">
                <AvatarImage src="/placeholder.svg?height=128&width=128" />
                <AvatarFallback className="text-2xl">JD</AvatarFallback>
              </Avatar>
              <CardTitle>Pranay Kumar Karvi</CardTitle>
              <CardDescription>AI/ML Engineer & Medical AI Researcher</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>Mumbai, Maharashtra</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <GraduationCap className="h-4 w-4" />
                <span>B-tech Computer Science</span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com/pranaykarvi" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://linkedin.com/pranaykarvi/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="mailto:pranaykarvi@gmail.com">
                    <Mail className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bio and Experience */}
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Background</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">
                  I'm a passionate AI/ML engineer with a strong focus on applying artificial intelligence to solve
                  real-world healthcare challenges. My journey into medical AI began during my graduate studies, where I
                  became fascinated by the potential of deep learning to assist medical professionals in diagnosis and
                  treatment.
                </p>
                <p className="text-gray-700">
                  With over 3 years of experience in machine learning and computer vision, I specialize in developing
                  robust AI models for medical image analysis. This pneumonia detection project represents my commitment
                  to making healthcare more accessible and accurate through technology.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Technical Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Machine Learning</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Deep Learning (CNN, RNN)</li>
                      <li>• Computer Vision</li>
                      <li>• Model Ensemble Techniques</li>
                      <li>• Transfer Learning</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Technologies</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Python, TensorFlow, PyTorch</li>
                      <li>• Next.js, React, TypeScript</li>
                      <li>• Hugging Face, Kaggle</li>
                      <li>• Docker, AWS, Vercel</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  My mission is to bridge the gap between cutting-edge AI research and practical healthcare
                  applications. I believe that AI should augment human expertise, not replace it, and I'm committed to
                  developing transparent, reliable, and ethical AI solutions that can truly benefit patients and
                  healthcare providers worldwide.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
