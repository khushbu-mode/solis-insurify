import './globals.css';
import ReduxProvider from './../redux/ReduxProvider';
import "../app/fontawesome"; 
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'Solis Insurify - Admin',
  description: 'Login App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <>
            {children}
            <Toaster position="top-right" reverseOrder={false} />
          </>
        </ReduxProvider>
      </body>
    </html>
  );
}

  
