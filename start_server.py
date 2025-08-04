#!/usr/bin/env python3
"""
Simple HTTP server for Δ-Λ Intelligence Simulation
Run this script to serve the simulation locally
"""

import http.server
import socketserver
import webbrowser
import os
from pathlib import Path

def start_server():
    """Start a local HTTP server for the simulation"""
    
    # Get the directory of this script
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Server configuration
    PORT = 8000
    Handler = http.server.SimpleHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            print(f"🚀 Δ-Λ Intelligence Simulation Server")
            print(f"📍 Serving at: http://localhost:{PORT}")
            print(f"📁 Directory: {script_dir}")
            print(f"🌐 Opening browser...")
            print(f"⏹️  Press Ctrl+C to stop the server")
            print("-" * 50)
            
            # Open browser automatically
            webbrowser.open(f'http://localhost:{PORT}')
            
            # Start serving
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ Port {PORT} is already in use")
            print(f"💡 Try: python start_server.py --port {PORT + 1}")
        else:
            print(f"❌ Server error: {e}")
    except Exception as e:
        print(f"❌ Unexpected error: {e}")

if __name__ == "__main__":
    import sys
    
    if "--help" in sys.argv or "-h" in sys.argv:
        print("Δ-Λ Intelligence Simulation Server")
        print("Usage: python start_server.py [--port PORT]")
        print("Default port: 8000")
        sys.exit(0)
    
    start_server() 