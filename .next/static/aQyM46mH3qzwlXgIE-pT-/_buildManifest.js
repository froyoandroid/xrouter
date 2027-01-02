self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/v1/freepi/stats",
        "destination": "/api/v1/freepi/stats"
      },
      {
        "source": "/v1/models/:path*",
        "destination": "/api/v1/models/:path*"
      },
      {
        "source": "/v1/models",
        "destination": "/api/v1/models"
      },
      {
        "source": "/models/:path*",
        "destination": "/api/v1/models/:path*"
      },
      {
        "source": "/models",
        "destination": "/api/v1/models"
      },
      {
        "source": "/model/:path*",
        "destination": "/api/v1/models/:path*"
      },
      {
        "source": "/model",
        "destination": "/api/v1/models"
      },
      {
        "source": "/v1/model/:path*",
        "destination": "/api/v1/models/:path*"
      },
      {
        "source": "/v1/model",
        "destination": "/api/v1/models"
      },
      {
        "source": "/v1/v1/:path*",
        "destination": "/api/v1/:path*"
      },
      {
        "source": "/v1/v1",
        "destination": "/api/v1"
      },
      {
        "source": "/codex/:path*",
        "destination": "/api/v1/responses"
      },
      {
        "source": "/responses",
        "destination": "/api/v1/responses"
      },
      {
        "source": "/systemone",
        "destination": "/api/v1/systemone"
      },
      {
        "source": "/v1beta/:path*",
        "destination": "/api/v1beta/:path*"
      },
      {
        "source": "/v1beta",
        "destination": "/api/v1beta"
      },
      {
        "source": "/v1/:path*",
        "destination": "/api/v1/:path*"
      },
      {
        "source": "/v1",
        "destination": "/api/v1"
      }
    ],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()