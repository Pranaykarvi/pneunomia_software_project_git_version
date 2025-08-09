import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { TreesIcon as Lungs, AlertTriangle, Stethoscope, Activity, Shield, Users } from "lucide-react"

export default function KnowledgePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Knowledge about Pneumonia</h1>
          <p className="text-xl text-gray-600">Understanding pneumonia and how chest X-rays help in diagnosis</p>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="text-center">
              <Lungs className="h-12 w-12 text-red-600 mx-auto mb-2" />
              <CardTitle>What is Pneumonia?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                An infection that inflames air sacs in one or both lungs, which may fill with fluid
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-2" />
              <CardTitle>Who's at Risk?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Children under 2, adults over 65, and people with weakened immune systems
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Stethoscope className="h-12 w-12 text-green-600 mx-auto mb-2" />
              <CardTitle>Diagnosis</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Chest X-rays are the primary tool for diagnosing pneumonia
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>Common questions about pneumonia and chest X-ray diagnosis</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="what-is-pneumonia">
                <AccordionTrigger>What exactly is pneumonia?</AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <p>
                    Pneumonia is an infection that inflames the air sacs (alveoli) in one or both lungs. The air sacs
                    may fill with fluid or pus, causing symptoms like cough with phlegm, fever, chills, and difficulty
                    breathing.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Bacterial</Badge>
                    <Badge variant="outline">Viral</Badge>
                    <Badge variant="outline">Fungal</Badge>
                    <Badge variant="outline">Mycoplasma</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Pneumonia can be caused by various organisms including bacteria, viruses, and fungi.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="symptoms">
                <AccordionTrigger>What are the symptoms of pneumonia?</AccordionTrigger>
                <AccordionContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center">
                        <AlertTriangle className="h-4 w-4 text-red-500 mr-2" />
                        Common Symptoms
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>• Cough with phlegm or pus</li>
                        <li>• Fever, sweating, and chills</li>
                        <li>• Shortness of breath</li>
                        <li>• Chest pain when breathing or coughing</li>
                        <li>• Fatigue and weakness</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Activity className="h-4 w-4 text-orange-500 mr-2" />
                        Severe Symptoms
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>• High fever (over 102°F)</li>
                        <li>• Rapid breathing</li>
                        <li>• Confusion (especially in elderly)</li>
                        <li>• Bluish lips or fingernails</li>
                        <li>• Severe chest pain</li>
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="xray-diagnosis">
                <AccordionTrigger>How do chest X-rays help diagnose pneumonia?</AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <p>Chest X-rays are the primary imaging tool for diagnosing pneumonia. They can reveal:</p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">What X-rays Show:</h4>
                    <ul className="text-sm space-y-1">
                      <li>
                        • <strong>Consolidation:</strong> Areas where air sacs are filled with fluid/pus appear white
                      </li>
                      <li>
                        • <strong>Infiltrates:</strong> Patchy or diffuse areas of infection
                      </li>
                      <li>
                        • <strong>Pleural effusion:</strong> Fluid accumulation around the lungs
                      </li>
                      <li>
                        • <strong>Air bronchograms:</strong> Air-filled bronchi visible through consolidated lung tissue
                      </li>
                    </ul>
                  </div>
                  <p className="text-sm text-gray-600">
                    Normal lungs appear dark on X-rays because they're filled with air, while infected areas appear
                    lighter due to fluid and inflammation.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="types">
                <AccordionTrigger>What are the different types of pneumonia?</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Community-Acquired Pneumonia (CAP)</CardTitle>
                        </CardHeader>
                        <CardContent className="text-xs">
                          <p>
                            Most common type, acquired outside healthcare settings. Often caused by Streptococcus
                            pneumoniae.
                          </p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Hospital-Acquired Pneumonia (HAP)</CardTitle>
                        </CardHeader>
                        <CardContent className="text-xs">
                          <p>Develops during hospital stay, often more serious due to antibiotic-resistant bacteria.</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Aspiration Pneumonia</CardTitle>
                        </CardHeader>
                        <CardContent className="text-xs">
                          <p>
                            Caused by inhaling food, liquid, or vomit into the lungs, often in people with swallowing
                            difficulties.
                          </p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Atypical Pneumonia</CardTitle>
                        </CardHeader>
                        <CardContent className="text-xs">
                          <p>
                            Caused by organisms like Mycoplasma, Chlamydia, or Legionella. Often has milder symptoms.
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="treatment">
                <AccordionTrigger>How is pneumonia treated?</AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Bacterial Pneumonia</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Antibiotics (amoxicillin, azithromycin)</li>
                        <li>• Rest and fluids</li>
                        <li>• Pain relievers for chest pain</li>
                        <li>• Hospitalization if severe</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Viral Pneumonia</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Antiviral medications (if available)</li>
                        <li>• Supportive care</li>
                        <li>• Rest and hydration</li>
                        <li>• Symptom management</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      <strong>Important:</strong> Always consult healthcare professionals for proper diagnosis and
                      treatment. Early treatment is crucial for better outcomes.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="prevention">
                <AccordionTrigger>How can pneumonia be prevented?</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm flex items-center">
                            <Shield className="h-4 w-4 mr-2" />
                            Vaccination
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-xs space-y-1">
                          <p>• Pneumococcal vaccines (PCV13, PPSV23)</p>
                          <p>• Annual flu vaccine</p>
                          <p>• COVID-19 vaccination</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Healthy Habits</CardTitle>
                        </CardHeader>
                        <CardContent className="text-xs space-y-1">
                          <p>• Regular hand washing</p>
                          <p>• Avoid smoking</p>
                          <p>• Maintain good nutrition</p>
                          <p>• Get adequate sleep</p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-green-50 p-3 rounded-lg">
                      <h4 className="font-semibold text-sm mb-1">High-Risk Groups Should:</h4>
                      <p className="text-xs text-green-800">
                        Consult healthcare providers about additional preventive measures, especially adults over 65,
                        young children, and people with chronic conditions like asthma, diabetes, or heart disease.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="ai-role">
                <AccordionTrigger>How does AI help in pneumonia diagnosis?</AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <p>
                    Artificial Intelligence, particularly deep learning models, can assist healthcare professionals in
                    several ways:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Benefits of AI</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Rapid image analysis</li>
                        <li>• Consistent interpretation</li>
                        <li>• Early detection capabilities</li>
                        <li>• Reduced human error</li>
                        <li>• 24/7 availability</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Limitations</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Requires expert validation</li>
                        <li>• Not a replacement for doctors</li>
                        <li>• May miss rare conditions</li>
                        <li>• Needs high-quality images</li>
                        <li>• Continuous model updates needed</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Remember:</strong> AI tools like this pneumonia detection system are designed to assist
                      healthcare professionals, not replace them. Always seek professional medical advice for health
                      concerns.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Medical Disclaimer */}
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="text-yellow-800 flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Medical Disclaimer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-yellow-800">
              The information provided on this page is for educational purposes only and should not be used as a
              substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your
              physician or other qualified health provider with any questions you may have regarding a medical
              condition. Never disregard professional medical advice or delay in seeking it because of something you
              have read on this website.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
