# new.nexgenfuelworks.com

For Ubuntu/Debian with Nginx running directly on the same server as Docker.

1. Create a DNS A record for `new.nexgenfuelworks.com` pointing to your server's public IPv4 address. If you add an AAAA record, it must point to a working server IPv6 address. Allow inbound TCP ports 80 and 443.
2. From the project root on your server, run:

```sh
docker compose up --build -d
sudo apt update
sudo apt install -y nginx certbot python3-certbot-nginx
sudo cp infrastructure/nginx/new.nexgenfuelworks.com.conf /etc/nginx/sites-available/new.nexgenfuelworks.com
sudo ln -s /etc/nginx/sites-available/new.nexgenfuelworks.com /etc/nginx/sites-enabled/new.nexgenfuelworks.com
sudo nginx -t && sudo systemctl reload nginx
```

Create the symlink only once. If a configuration for this hostname already exists, update that configuration instead of enabling a second server block.

3. After DNS resolves to your server and HTTP works, enable HTTPS:

```sh
sudo certbot --nginx -d new.nexgenfuelworks.com --redirect
sudo certbot renew --dry-run
```

Certbot adds the certificate configuration and redirects HTTP to HTTPS. Open https://new.nexgenfuelworks.com.

The Docker port mapping remains `3002:3002`. No server configuration or DNS changes have been applied by this repository.

References: [Nginx proxy module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html), [Ubuntu TLS certificate setup](https://ubuntu.com/server/docs/how-to/security/obtain-tls-certificates/).
