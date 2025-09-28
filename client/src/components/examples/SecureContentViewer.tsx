import { SecureContentViewer } from '../SecureContentViewer';

export default function SecureContentViewerExample() {
  const expirationDate = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes from now
  
  const sampleContent = `Welcome to Advanced Mathematics - Calculus Fundamentals

In this comprehensive lesson, we'll explore the fundamental concepts of calculus that form the foundation for advanced mathematical analysis.

What is Calculus?
Calculus is a branch of mathematics that deals with rates of change and accumulation. It consists of two main branches: differential calculus and integral calculus.

Differential Calculus
Differential calculus focuses on the concept of the derivative, which represents the rate of change of a function. The derivative of a function f(x) at a point x is defined as the limit of the difference quotient as the increment approaches zero.

Key Concepts:
• Limits and continuity
• The definition of a derivative
• Rules of differentiation
• Applications to optimization problems

Integral Calculus
Integral calculus is concerned with the concept of the integral, which represents accumulation or the area under a curve. The integral is essentially the reverse operation of differentiation.

Applications:
• Finding areas and volumes
• Solving differential equations
• Physics applications (motion, work, energy)
• Economics and business applications

Practice Problems
Work through the following problems to reinforce your understanding:

1. Find the derivative of f(x) = 3x² + 2x - 5
2. Calculate the definite integral of g(x) = x² from 0 to 3
3. Apply the chain rule to find the derivative of h(x) = sin(2x + 1)

Remember: Practice is essential for mastering calculus concepts. Take your time to understand each step before moving to more complex problems.`;

  return (
    <SecureContentViewer
      topicId="calculus-fundamentals"
      title="Calculus Fundamentals"
      content={sampleContent}
      expiresAt={expirationDate}
      onExpire={() => console.log('Content access expired')}
      userWatermark="demo.user@example.com"
    />
  );
}