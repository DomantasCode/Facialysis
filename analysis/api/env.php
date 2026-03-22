<?php

if (!function_exists('load_env_map')) {
    function load_env_map() {
        static $loaded = false;
        static $env = [];

        if ($loaded) {
            return $env;
        }

        $loaded = true;

        $paths = [
            __DIR__ . '/../../.env',
            __DIR__ . '/../.env'
        ];

        foreach ($paths as $path) {
            if (!is_readable($path)) {
                continue;
            }

            $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            if ($lines === false) {
                continue;
            }

            foreach ($lines as $line) {
                $line = trim($line);

                if ($line === '' || $line[0] === '#') {
                    continue;
                }

                $parts = explode('=', $line, 2);
                if (count($parts) !== 2) {
                    continue;
                }

                $key = trim($parts[0]);
                $value = trim($parts[1]);

                if ($key === '') {
                    continue;
                }

                if ((str_starts_with($value, '"') && str_ends_with($value, '"')) || (str_starts_with($value, "'") && str_ends_with($value, "'"))) {
                    $value = substr($value, 1, -1);
                }

                $env[$key] = $value;
            }

            break;
        }

        return $env;
    }
}

if (!function_exists('env_value')) {
    function env_value($key, $default = '') {
        $serverValue = $_SERVER[$key] ?? null;
        if ($serverValue !== null && $serverValue !== '') {
            return $serverValue;
        }

        $envValue = $_ENV[$key] ?? null;
        if ($envValue !== null && $envValue !== '') {
            return $envValue;
        }

        $systemValue = getenv($key);
        if ($systemValue !== false && $systemValue !== '') {
            return $systemValue;
        }

        $fileEnv = load_env_map();
        if (array_key_exists($key, $fileEnv) && $fileEnv[$key] !== '') {
            return $fileEnv[$key];
        }

        return $default;
    }
}
