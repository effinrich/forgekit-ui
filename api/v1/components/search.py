import sys
from pathlib import Path

for _parent in Path(__file__).resolve().parents:
    if (_parent / "forgekit_api" / "__init__.py").is_file():
        _root = str(_parent)
        if _root not in sys.path:
            sys.path.insert(0, _root)
        break

from forgekit_api.entries import bind
from forgekit_api.routes import route_component_search

class handler(bind(get=route_component_search)):
    pass