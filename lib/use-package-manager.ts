"use client";

import { useCallback, useSyncExternalStore } from "react";

import {
  DEFAULT_PACKAGE_MANAGER,
  getRegistryInstallCommand,
  getRegistryInstallTarget,
  isPackageManager,
  type PackageManager,
  type RegistryInstallMode,
} from "@/lib/registry-install-command";

export const PACKAGE_MANAGER_STORAGE_KEY = "ericts-ui:package-manager";

const PACKAGE_MANAGER_CHANGE_EVENT = "ericts-ui:package-manager-change";

let volatilePackageManager: PackageManager | null = null;

type PackageManagerSnapshot = PackageManager | null;

function getStoredPackageManager(
  defaultPackageManager: PackageManager,
): PackageManager {
  try {
    const storedPackageManager = window.localStorage.getItem(
      PACKAGE_MANAGER_STORAGE_KEY,
    );

    if (isPackageManager(storedPackageManager)) {
      return storedPackageManager;
    }

    return defaultPackageManager;
  } catch {
    // Fall back to the in-memory preference when storage is unavailable.
    return volatilePackageManager ?? defaultPackageManager;
  }
}

function subscribeToPackageManager(onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== PACKAGE_MANAGER_STORAGE_KEY) {
      return;
    }

    volatilePackageManager = null;
    onStoreChange();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(PACKAGE_MANAGER_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(PACKAGE_MANAGER_CHANGE_EVENT, onStoreChange);
  };
}

function getServerPackageManager(): PackageManagerSnapshot {
  return null;
}

export function usePackageManager(
  defaultPackageManager: PackageManager = DEFAULT_PACKAGE_MANAGER,
) {
  const packageManager = useSyncExternalStore(
    subscribeToPackageManager,
    () => getStoredPackageManager(defaultPackageManager),
    getServerPackageManager,
  );

  const setPackageManager = useCallback((value: PackageManager) => {
    volatilePackageManager = value;

    try {
      window.localStorage.setItem(PACKAGE_MANAGER_STORAGE_KEY, value);
    } catch {
      // The picker still works for this session when storage is unavailable.
    }

    window.dispatchEvent(new Event(PACKAGE_MANAGER_CHANGE_EVENT));
  }, []);

  return [
    packageManager ?? defaultPackageManager,
    setPackageManager,
    packageManager !== null,
  ] as const;
}

export type RegistryInstallCommandOptions = {
  name: string;
  /**
   * Items named before `name` in the same command. A theme only replaces a
   * project's existing values when it is named, not when it arrives as a
   * dependency.
   */
  installWith?: readonly string[];
  mode?: RegistryInstallMode;
  /** Replace files the project already has instead of asking. */
  overwrite?: boolean;
  defaultPackageManager?: PackageManager;
};

/**
 * The reader's package manager and the install command for an item in each
 * one: the state every install-command appearance shares.
 */
export function useRegistryInstallCommand({
  name,
  installWith = [],
  mode = "namespace",
  overwrite = false,
  defaultPackageManager = DEFAULT_PACKAGE_MANAGER,
}: RegistryInstallCommandOptions) {
  const [packageManager, setPackageManager, isPackageManagerReady] =
    usePackageManager(defaultPackageManager);
  const installTarget = [...installWith, name]
    .map((item) => getRegistryInstallTarget(item, mode))
    .join(" ");
  const commandFor = (item: PackageManager) =>
    getRegistryInstallCommand(installTarget, item, { overwrite });

  return {
    packageManager,
    setPackageManager,
    isPackageManagerReady,
    commandFor,
  };
}
