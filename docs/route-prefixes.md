# Route prefixes

For backwards compatibility, every feature router is mounted both with and
without the `API_PREFIX` value. New clients should consistently use one style
within a deployment to avoid mixing base URLs.
