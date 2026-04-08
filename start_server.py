from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import socket


HOST = "0.0.0.0"
PORT = 8000


def get_local_ip():
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        sock.connect(("8.8.8.8", 80))
        return sock.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        sock.close()


def main():
    server = ThreadingHTTPServer((HOST, PORT), SimpleHTTPRequestHandler)
    local_ip = get_local_ip()
    print(f"本地访问: http://127.0.0.1:{PORT}")
    print(f"手机访问: http://{local_ip}:{PORT}")
    print("按 Ctrl+C 停止服务")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n服务已停止")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
