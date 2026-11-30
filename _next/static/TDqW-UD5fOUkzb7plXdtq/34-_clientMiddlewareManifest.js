self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/setelsham-demo(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!_next|api|admin|.*\\..*).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/((?!_next|api|admin|.*\\..*).*)"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()