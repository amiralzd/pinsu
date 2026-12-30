<?php

use App\Providers\AppServiceProvider;

return [
    AppServiceProvider::class,
    App\Modules\Core\CoreServiceProvider::class,
    App\Modules\Team\TeamProvider::class,
    App\Modules\Identity\IdentityProvider::class,
    App\Modules\Builder\BuilderProvider::class,
    App\Modules\Taxonomy\TaxonomyProvider::class,
    App\Modules\Locations\LocationsProvider::class,
    App\Modules\People\PeopleProvider::class,
    App\Modules\Directory\DirectoryProvider::class,
    App\Modules\Billing\BillingProvider::class,
    App\Modules\Payments\PaymentsProvider::class,
    App\Modules\Advertising\AdvertisingProvider::class,
    App\Modules\Reservations\ReservationsProvider::class,
    App\Modules\Reviews\ReviewsProvider::class,
    App\Modules\Journal\JournalProvider::class,
    App\Modules\Pages\PagesProvider::class,
    App\Modules\Tickets\TicketsProvider::class,
    App\Modules\Alerts\AlertsProvider::class,
    App\Modules\Seo\SeoProvider::class,
    App\Modules\Media\MediaProvider::class,
    App\Modules\Analytics\AnalyticsProvider::class,
    \App\Modules\Campaigns\CampaignsProvider::class,

    \App\Modules\AdminNav\AdminNavProvider::class,

    \App\Modules\Sms\SmsProvider::class,

    \App\Modules\Audit\AuditProvider::class,

    \App\Modules\Tours\ToursProvider::class,

    \App\Modules\Health\HealthProvider::class,

    \App\Modules\Bridge\BridgeProvider::class,

    \App\Modules\Live\LiveProvider::class,

    \App\Modules\Release\ReleaseProvider::class,

    \App\Modules\PinsUI\UiProvider::class,
];
