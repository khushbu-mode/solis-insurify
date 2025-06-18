import './globals.css';
import ReduxProvider from './../lib/redux/ReduxProvider';
import "../app/fontawesome"; 

export const metadata = {
  title: 'My App',
  description: 'Login App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}

  
