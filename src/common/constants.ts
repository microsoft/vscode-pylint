// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.

import * as path from 'path';
import { resolveExtensionRoot, ToolConfig } from '../../external/vscode-common-python-lsp/typescript/dist';

export const EXTENSION_ROOT_DIR = resolveExtensionRoot(__dirname);

export const PYLINT_CONFIG_FILES = ['.pylintrc', 'pylintrc', 'pyproject.toml', 'setup.cfg', 'tox.ini'];

export const MINIMUM_PYTHON_MAJOR = 3;
export const MINIMUM_PYTHON_MINOR = 10;

// eslint-disable-next-line @typescript-eslint/naming-convention
export const PYLINT_TOOL_CONFIG: ToolConfig = {
    toolId: 'pylint',
    workspaceEnablementSetting: 'enabled',
    toolDisplayName: 'Pylint',
    toolModule: 'pylint',
    minimumPythonVersion: { major: MINIMUM_PYTHON_MAJOR, minor: MINIMUM_PYTHON_MINOR },
    configFiles: PYLINT_CONFIG_FILES,
    serverScript: path.join(EXTENSION_ROOT_DIR, 'bundled', 'tool', 'lsp_server.py'),
    debugServerScript: path.join(EXTENSION_ROOT_DIR, 'bundled', 'tool', '_debug_server.py'),
    pythonUtf8: true,
    refreshExtensionOnPackagesChange: true,
    settingsDefaults: {
        enabled: true,
        severity: {
            convention: 'Information',
            error: 'Error',
            fatal: 'Error',
            refactor: 'Hint',
            warning: 'Warning',
            info: 'Information',
        },
        ignorePatterns: [],
        lintOnChange: false,
        extraPaths: [],
    },
    trackedSettings: [
        'args',
        'cwd',
        'enabled',
        'severity',
        'path',
        'interpreter',
        'importStrategy',
        'showNotifications',
        'ignorePatterns',
        'lintOnChange',
        'extraPaths',
    ],
};
