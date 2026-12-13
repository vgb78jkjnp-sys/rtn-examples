// import { AuthGate } from '../auth';

function ProtectedRoute({ children }) {
  // Auth disabled: render the page without the AuthGate check.
  // return <AuthGate>{children}</AuthGate>;
  return children;
}

export default ProtectedRoute;
