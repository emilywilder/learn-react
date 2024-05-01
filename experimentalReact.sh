#!/bin/sh

RESET_COLOR='\033[0m'
RED='\033[0;31m'
GREEN='\033[0;32m'

LOGFILE="$(basename "$0").log"
PACKAGES="react react-dom eslint-plugin-react-hooks"
ERRORS=0
NPM_ARGS=""

usage() {
    echo "usage: $(basename "$0") [-f force] <command>" >&2
    echo
    echo "command can be any of the following:"
    echo
    echo "   install      install experimental"
    echo "   uninstall    install latest"
}

incr_errors() {
    ERRORS=$((ERRORS + 1))
}

install_packages() {
    if [ ! $# -gt 0 ]; then
        echo "${RED}ERROR:${RESET_COLOR} install_packages called without a list of packages to install" >&2
        incr_errors
    else
        _packages="$*"
        printf "Installing %s..." "${_packages}"
        # shellcheck disable=SC2086
        if npm install "${NPM_ARGS}" ${_packages} > "${LOGFILE}" 2>&1; then
            echo "${GREEN}OK${RESET_COLOR}"
        else
            echo "${RED}failed${RESET_COLOR}"
            grep -A 1 "For a full report see" "${LOGFILE}"
            incr_errors
        fi
    fi
}

install_packages_version() {
    if [ -z "${1}" ]; then
        echo "${RED}ERROR:${RESET_COLOR} install_packages_version called without a version" >&2
        incr_errors
    else
        _packages=""
        _version=${1}
        for _package in ${PACKAGES}; do
            _packages="${_packages} ${_package}@${_version}"
        done
        install_packages "${_packages}"

    fi
}

while getopts "f" opt; do
    case $opt in
        f)
            NPM_ARGS="--force"
            ;;
        \?)
            usage
            exit 1
            ;;
    esac
done

shift $((OPTIND - 1))

case "${1}" in
    "install")
        install_packages_version "experimental"
        ;;
    "uninstall")
        install_packages_version "latest"
        ;;
    *)
        usage
        ;;
esac

exit ${ERRORS}
