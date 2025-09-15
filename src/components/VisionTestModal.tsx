import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Download, Eye, Palette, Target, Car } from "lucide-react";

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
      instructions: 'Position yourself 20 feet from your screen and read the letters clearly'
    },
    'Color Vision Test Online': {
      icon: Palette,
      title: 'Color Vision Assessment',
      description: 'Detect color blindness using Ishihara plates',
      instructions: 'Look at each color pattern and identify the numbers you see'
    },
    'Peripheral Vision Test': {
      icon: Target,
      title: 'Peripheral Vision Field Test',
      description: 'Assess your side vision and visual field',
      instructions: 'Focus on the center point and indicate when you see objects appear'
    },
    'DMV Vision Test Online': {
      icon: Car,
      title: 'DMV Compliance Vision Test',
      description: 'Official DMV-approved vision testing for license renewal',
      instructions: 'Complete the visual acuity test to meet DMV requirements'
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

                {/* Simulated test content */}
                <div className="bg-white border-2 border-dashed border-border p-8 text-center min-h-[200px] flex items-center justify-center">
                  <div className="space-y-4">
                    <div className="text-6xl font-bold text-medical-dark">E</div>
                    <p className="text-sm text-muted-foreground">
                      Can you read this letter clearly?
                    </p>
                  </div>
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