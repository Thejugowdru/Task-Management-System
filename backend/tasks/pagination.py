from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response


class CustomPagination(PageNumberPagination):
    page_size = 10                           # Default number of records per page
    max_page_size = 20                      # Maximum number of records allowed per page
    # Query parameter used to navigate between pages
    page_query_param = "page-num"
    # Query parameter used to customize page size
    page_size_query_param = "page-size"

    def get_paginated_response(self, data):
        return Response({
            "next": self.get_next_link(),
            "previous": self.get_previous_link(),
            "count": self.page.paginator.count,
            "current_page": self.page.number,
            "total_pages": self.page.paginator.num_pages,
            "page_size": self.get_page_size(self.request),
            "results": data
        })
