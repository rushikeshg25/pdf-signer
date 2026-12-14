"""Runtime evidence checks, which Python -O must never remove."""


def require(condition, message='benchmark validation failed'):
    if not condition:
        raise ValueError(message)
