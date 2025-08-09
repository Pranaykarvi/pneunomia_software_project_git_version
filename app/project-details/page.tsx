import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Brain, Database, Cpu, Cloud, BarChart3, Settings } from "lucide-react"

export default function ProjectDetailsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Project Details</h1>
          <p className="text-xl text-gray-600">
            Deep dive into the technical implementation of our pneumonia detection system
          </p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="model">Model Architecture</TabsTrigger>
            <TabsTrigger value="data">Dataset</TabsTrigger>
            <TabsTrigger value="training">Training</TabsTrigger>
            <TabsTrigger value="deployment">Deployment</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-6 w-6 text-blue-600" />
                  <span>Project Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">
                  This pneumonia detection system leverages state-of-the-art deep learning techniques to analyze chest
                  X-ray images and provide accurate pneumonia diagnosis assistance. The project combines multiple
                  convolutional neural network architectures in an ensemble approach to maximize prediction accuracy and
                  reliability.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Key Features</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center space-x-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Ensemble of multiple CNN architectures</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="outline">✓</Badge>
                        <span>High accuracy pneumonia detection</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Real-time image processing</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Confidence score reporting</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Technology Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge>Python</Badge>
                      <Badge>TensorFlow</Badge>
                      <Badge>Keras</Badge>
                      <Badge>Next.js</Badge>
                      <Badge>Hugging Face</Badge>
                      <Badge>Vercel</Badge>
                      <Badge>Kaggle</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="model" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Cpu className="h-6 w-6 text-green-600" />
                  <span>Model Architecture</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-700">
                  Our pneumonia detection system employs an ensemble approach, combining three powerful convolutional
                  neural network architectures to achieve superior performance.
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">ResNet-50</CardTitle>
                      <CardDescription>Residual Networks</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-1">
                        <li>• 50 layers deep</li>
                        <li>• Skip connections</li>
                        <li>• Excellent gradient flow</li>
                        <li>• Pre-trained on ImageNet</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">DenseNet-121</CardTitle>
                      <CardDescription>Dense Connections</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-1">
                        <li>• Dense connectivity pattern</li>
                        <li>• Feature reuse</li>
                        <li>• Parameter efficiency</li>
                        <li>• Strong gradient flow</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">EfficientNet-B0</CardTitle>
                      <CardDescription>Compound Scaling</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-1">
                        <li>• Compound scaling method</li>
                        <li>• Mobile inverted bottleneck</li>
                        <li>• Squeeze-and-excitation</li>
                        <li>• High efficiency</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Ensemble Strategy</h4>
                  <p className="text-sm text-gray-700">
                    The final prediction is computed using weighted averaging of the three models' outputs, with weights
                    determined through validation performance. This approach reduces overfitting and improves
                    generalization across diverse chest X-ray images.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-6 w-6 text-purple-600" />
                  <span>Dataset Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Chest X-Ray Images (Pneumonia)</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      The dataset consists of chest X-ray images from pediatric patients aged 1-5 years from Guangzhou
                      Women and Children's Medical Center.
                    </p>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Total Images:</span>
                        <Badge>5,863</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Normal:</span>
                        <Badge variant="outline">1,583</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Pneumonia:</span>
                        <Badge variant="outline">4,280</Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Data Preprocessing</h4>
                    <ul className="text-sm space-y-2">
                      <li className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          1
                        </Badge>
                        <span>Image resizing to 224×224 pixels</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          2
                        </Badge>
                        <span>Normalization using ImageNet statistics</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          3
                        </Badge>
                        <span>Data augmentation (rotation, flip, zoom)</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          4
                        </Badge>
                        <span>Train/validation/test split (70/15/15)</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Data Source</h4>
                  <p className="text-sm text-gray-700">
                    Dataset available on Kaggle: "Chest X-Ray Images (Pneumonia)" by Paul Mooney. The images were
                    selected from retrospective cohorts of pediatric patients and were graded by expert physicians
                    before being used for AI training.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="training" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-6 w-6 text-orange-600" />
                  <span>Training Process</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Training Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Optimizer:</span>
                        <Badge>Adam</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Learning Rate:</span>
                        <Badge variant="outline">0.0001</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Batch Size:</span>
                        <Badge variant="outline">32</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Epochs:</span>
                        <Badge variant="outline">50</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Loss Function:</span>
                        <Badge>Binary Crossentropy</Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Performance Metrics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Accuracy:</span>
                        <Badge className="bg-green-100 text-green-800">94.2%</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Precision:</span>
                        <Badge className="bg-blue-100 text-blue-800">92.8%</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Recall:</span>
                        <Badge className="bg-purple-100 text-purple-800">95.1%</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>F1-Score:</span>
                        <Badge className="bg-orange-100 text-orange-800">93.9%</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Training Strategy</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Transfer Learning</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs text-gray-600">
                        Started with pre-trained ImageNet weights and fine-tuned on chest X-ray data
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Early Stopping</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs text-gray-600">
                        Monitored validation loss with patience of 10 epochs to prevent overfitting
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Learning Rate Scheduling</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs text-gray-600">
                        Reduced learning rate by factor of 0.5 when validation loss plateaued
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deployment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Cloud className="h-6 w-6 text-blue-600" />
                  <span>Deployment Architecture</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-700">
                  The pneumonia detection system is deployed using a modern, scalable architecture that ensures fast
                  inference times and reliable performance.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center space-x-2">
                        <Settings className="h-5 w-5" />
                        <span>Model Hosting</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Platform:</span>
                        <Badge>Hugging Face Spaces</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Runtime:</span>
                        <Badge variant="outline">Python 3.9</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Framework:</span>
                        <Badge variant="outline">TensorFlow 2.x</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">API:</span>
                        <Badge variant="outline">FastAPI</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center space-x-2">
                        <Cloud className="h-5 w-5" />
                        <span>Web Application</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Platform:</span>
                        <Badge>Vercel</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Framework:</span>
                        <Badge variant="outline">Next.js 14</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Styling:</span>
                        <Badge variant="outline">Tailwind CSS</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Components:</span>
                        <Badge variant="outline">shadcn/ui</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Deployment Pipeline</h4>
                  <ol className="text-sm space-y-1 text-gray-700">
                    <li>1. Model training and validation on Kaggle notebooks</li>
                    <li>2. Model export and optimization for inference</li>
                    <li>3. API development and testing with FastAPI</li>
                    <li>4. Model deployment to Hugging Face Spaces</li>
                    <li>5. Frontend development with Next.js and shadcn/ui</li>
                    <li>6. Web application deployment to Vercel</li>
                    <li>7. Integration testing and performance monitoring</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
