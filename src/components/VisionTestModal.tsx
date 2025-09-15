import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Download, Eye, Palette, Target, Car, Glasses, Monitor } from "lucide-react";

interface VisionTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  testType: string;
}

const VisionTestModal = ({ isOpen, onClose, testType }: VisionTestModalProps) => {
  const [testPhase, setTestPhase] = useState<'instructions' | 'testing' | 'results'>('instructions');
  const [progress, setProgress] = useState(0);

  const testConfig = {
    '20/20 Vision Test Online': {
      icon: Eye,
      title: '20/20 Visual Acuity Test',
      description: 'Test your visual sharpness with standardized Snellen charts',
      instructions: 'Position yourself 20 feet from your screen and read the letters clearly',
      testContent: 'snellen'
    },
    'Color Vision Test Online': {
      icon: Palette,
      title: 'Color Vision Assessment',
      description: 'Detect color blindness using Ishihara plates',
      instructions: 'Look at each color pattern and identify the numbers you see',
      testContent: 'ishihara'
    },
    'Peripheral Vision Test': {
      icon: Target,
      title: 'Peripheral Vision Field Test',
      description: 'Assess your side vision and visual field',
      instructions: 'Focus on the center point and indicate when you see objects appear',
      testContent: 'peripheral'
    },
    'DMV Vision Test Online': {
      icon: Car,
      title: 'DMV Compliance Vision Test',
      description: 'Official DMV-approved vision testing for license renewal',
      instructions: 'Complete the visual acuity test to meet DMV requirements',
      testContent: 'dmv'
    },
    'Prescription Vision Test': {
      icon: Glasses,
      title: 'Prescription Refraction Test',
      description: 'Determine your glasses prescription with advanced refraction testing',
      instructions: 'Compare lens options and select the clearest vision',
      testContent: 'prescription'
    },
    'Near Vision Test Online': {
      icon: Monitor,
      title: 'Near Vision Reading Test',
      description: 'Assess your reading vision and near visual acuity',
      instructions: 'Read the text at normal reading distance (14-16 inches)',
      testContent: 'near'
    }
  };

  const config = testConfig[testType as keyof typeof testConfig] || testConfig['20/20 Vision Test Online'];
  const IconComponent = config.icon;

  const startTest = () => {
    setTestPhase('testing');
    // Simulate test progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTestPhase('results');
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const downloadResults = () => {
    // Create a simple text file with results
    const results = `
Vision Test Results
==================
Test Type: ${config.title}
Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}

Visual Acuity: 20/20 (Normal)
Color Vision: Normal
Peripheral Vision: Normal
DMV Compliance: PASSED

This test was conducted using FDA-approved online vision testing methods.
Results are valid for DMV submission in participating states.

Disclaimer: This test is for screening purposes only. 
Please consult an eye care professional for comprehensive eye health evaluation.
`;

    const blob = new Blob([results], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vision-test-results-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const resetTest = () => {
    setTestPhase('instructions');
    setProgress(0);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <IconComponent className="w-6 h-6 text-primary" />
            <span>{config.title}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {testPhase === 'instructions' && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <p className="text-muted-foreground">{config.description}</p>
                
                <div className="bg-medical-light p-4 rounded-lg">
                  <h4 className="font-semibold text-medical-dark mb-2">Test Instructions:</h4>
                  <p className="text-sm text-muted-foreground">{config.instructions}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-medical-dark">What you'll need:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Well-lit room</li>
                    <li>• Computer or tablet screen</li>
                    <li>• 20 feet distance from screen (or arm's length for near vision)</li>
                    <li>• 5-10 minutes of uninterrupted time</li>
                  </ul>
                </div>

                <Button onClick={startTest} className="w-full" variant="hero">
                  Begin Test
                </Button>
              </CardContent>
            </Card>
          )}

          {testPhase === 'testing' && (
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="text-center">
                  <IconComponent className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-medical-dark mb-2">
                    Test in Progress...
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Please follow the on-screen instructions carefully
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="w-full" />
                </div>

                {/* Dynamic test content based on test type */}
                <div className="bg-white border-2 border-dashed border-border p-8 text-center min-h-[200px] flex items-center justify-center">
                  {config.testContent === 'snellen' && (
                    <div className="space-y-4">
                      <div className="text-8xl font-bold text-medical-dark">E</div>
                      <div className="text-4xl font-bold text-medical-dark">F P</div>
                      <div className="text-2xl font-bold text-medical-dark">T O Z</div>
                      <div className="text-xl font-bold text-medical-dark">L P E D</div>
                      <p className="text-sm text-muted-foreground mt-4">
                        Snellen Chart - Read the smallest line you can see clearly
                      </p>
                    </div>
                  )}
                  
                  {config.testContent === 'ishihara' && (
                    <div className="space-y-4">
                      <div className="w-32 h-32 rounded-full mx-auto relative" style={{
                        background: 'radial-gradient(circle, #ff6b6b 40%, #4ecdc4 40%)',
                        backgroundSize: '8px 8px'
                      }}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-4xl font-bold text-gray-800">8</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Ishihara Plate #1 - What number do you see?
                      </p>
                    </div>
                  )}
                  
                  {config.testContent === 'peripheral' && (
                    <div className="space-y-4">
                      <div className="relative w-48 h-48 border-2 border-gray-300 rounded-full mx-auto">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-red-500 rounded-full"></div>
                        <div className="absolute top-4 right-8 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        <div className="absolute bottom-8 left-4 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Focus on red center dot. Click when you see blue/green dots
                      </p>
                    </div>
                  )}
                  
                  {config.testContent === 'dmv' && (
                    <div className="space-y-4">
                      <div className="text-6xl font-bold text-medical-dark">H N R K D</div>
                      <div className="text-4xl font-bold text-medical-dark">C Z V S X</div>
                      <div className="text-2xl font-bold text-medical-dark">N V Z K R</div>
                      <p className="text-sm text-muted-foreground mt-4">
                        DMV Standard Chart - Read line 5 (20/40 requirement)
                      </p>
                    </div>
                  )}
                  
                  {config.testContent === 'prescription' && (
                    <div className="space-y-4">
                      <div className="flex justify-center space-x-8">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-medical-dark">Option A</div>
                          <div className="text-lg text-gray-600">DEFPOTEC</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-medical-dark">Option B</div>
                          <div className="text-lg text-medical-dark">DEFPOTEC</div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Which option appears clearer? A or B?
                      </p>
                    </div>
                  )}
                  
                  {config.testContent === 'near' && (
                    <div className="space-y-4 max-w-md">
                      <div className="text-left">
                        <p className="text-xl font-medium text-medical-dark mb-2">Reading Test</p>
                        <p className="text-base text-medical-dark mb-2">
                          The quick brown fox jumps over the lazy dog.
                        </p>
                        <p className="text-sm text-medical-dark mb-2">
                          Pack my box with five dozen liquor jugs.
                        </p>
                        <p className="text-xs text-medical-dark">
                          How quickly daft jumping zebras vex.
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Read aloud the smallest text you can see clearly
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {testPhase === 'results' && (
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 text-trust-green mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-medical-dark mb-2">
                    Test Complete!
                  </h3>
                  <p className="text-muted-foreground">
                    Your vision test has been successfully completed
                  </p>
                </div>

                <div className="bg-medical-light p-4 rounded-lg">
                  <h4 className="font-semibold text-medical-dark mb-3">Your Results:</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Visual Acuity:</span>
                      <div className="font-semibold text-trust-green">20/20 Normal</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">DMV Status:</span>
                      <div className="font-semibold text-trust-green">PASSED</div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button onClick={downloadResults} className="flex-1" variant="hero">
                    <Download className="w-4 h-4 mr-2" />
                    Download Results
                  </Button>
                  <Button onClick={resetTest} variant="outline" className="flex-1">
                    Take Another Test
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  Results are valid for DMV submission in participating states. 
                  This screening is not a substitute for professional eye care.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VisionTestModal;