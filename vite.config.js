import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
// import externalize from 'vite-plugin-externalize-dependencies';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [tsconfigPaths(), react(),
    // externalize({
    //   externals: [
    //     "react", // Externalize "react", and all of its subexports (e.g., react/jsx-runtime)
    //     /^external-.*/, // Externalize all modules starting with "external-"
    //     (moduleName) => moduleName.includes("external"), // Externalize all modules containing "external"
    //   ],
    // }),
  ],
   resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    allowedHosts:["localhost","127.0.0.1","172.20.3.42"],
    port: 3000,
    hmr: {
      host: "172.20.3.42", // VM’s IP, for hot module reloading if needed
    },
    https: {
      key: fs.readFileSync(path.resolve(__dirname, 'certs/intelliswift.key')),
      cert: fs.readFileSync(path.resolve(__dirname, 'certs/cert.crt'))
    },
  },
  // server: {
  //   host: "0.0.0.0", // Bind to all interfaces
  //   strictPort: true,
  //   port: 3000,
  //   hmr: {
  //     host: "172.20.3.42", // VM’s IP, for hot module reloading if needed
  //   },
  //   https: {
  //     key: fs.readFileSync(path.resolve(__dirname, 'certs/intelliswift.key')),
  //     cert: fs.readFileSync(path.resolve(__dirname, 'certs/cert.crt'))
  //   },
  // },
  build: {
    rollupOptions: {
      // external: ['react-chartjs-2','react-icons', 'react-circle-progress-bar'],
      external: ['react-icons'],
      optimizeDeps: {
          exclude: ['react-chartjs-2', 'chart.js', 'react-icons', 'react-circle-progress-bar'],
        include: ['react/jsx-runtime'],
        },
        
      // output: {
      //   globals: {
      //     // 'react-chartjs-2': 'ReactChartjs2',
      //     'react-icons': 'ReactIcons',
      //     'react-circle-progress-bar': 'ReactCircleProgressBar',
      //   },
      // },  
    },
    commonjsOptions: {
      transformMixedEsModules: true
    }
  },
  optimizeDeps: {
    include: ['react-circle-progress-bar'],
  },
});

