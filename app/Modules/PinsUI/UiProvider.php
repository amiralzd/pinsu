<?php
namespace App\Modules\PinsUI;
use Illuminate\Support\ServiceProvider;

final class UiProvider extends ServiceProvider {
    public function boot(): void {
        $this->app->booted(function () {
            $this->app['router']->prependMiddlewareToGroup('web', UiLayer::class);
        });
    }

}
final class UiLayer {
    public function handle($request, $next) {
        $res = $next($request);
        if (!$request->isMethod('GET') || $res->getStatusCode() !== 200 ||
            !str_contains(strtolower((string)$res->headers->get('Content-Type')), 'text/html') ||
            $res->headers->has('Content-Disposition') || $res->headers->has('Content-Encoding')) return $res;
        $html = $res->getContent();
        if (!is_string($html) || str_contains($html,'id="pinsu-ui37"')) return $res;
        $html = preg_replace_callback('~<title\b[^>]*>[^<]*</title>|<(?:meta|body)\b[^>]*>~iu', static function ($m) {
            return str_replace(['کاوینا','كاوينا','KAAVINA','Kaavina'],['پینسو','پینسو','PINSU','Pinsu'],$m[0]);
        }, $html) ?? $html;
        $head = '<link id="pinsu-ui37" rel="stylesheet" href="/assets/ps37.css?v=45"><link rel="icon" type="image/png" href="/assets/ps37-mark.png"><script defer src="/assets/ps37.js"></script>';
        $pos = stripos($html,'</head>');
        if ($pos === false && preg_match('~<body\b[^>]*>~i',$html,$match,PREG_OFFSET_CAPTURE)) {
            $pos = $match[0][1];
        }
        if ($pos === false) return $res;
        $res->headers->remove('Content-Length');
        return $res->setContent(substr_replace($html,$head,$pos,0));
    }
}
