from flask import Blueprint, jsonify, render_template, send_from_directory

from .projects import PROJECTS
from .translations import DEFAULT_LANGUAGE, EMAIL, LANGUAGES, TRANSLATIONS


bp = Blueprint("routes", __name__)


@bp.route("/")
def index():
    return render_template(
        "index.html",
        projects=PROJECTS,
        email=EMAIL,
        default_language=DEFAULT_LANGUAGE,
        languages=LANGUAGES,
        messages=TRANSLATIONS[DEFAULT_LANGUAGE],
        translations=TRANSLATIONS,
    )


@bp.route("/quiz")
@bp.route("/quiz/")
def quiz():
    return send_from_directory(bp.root_path + "/static/quiz", "index.html")


@bp.route("/kalender")
@bp.route("/kalender/")
def kalender():
    return send_from_directory(bp.root_path + "/static/kalender", "sanjaadvent.mp4")


@bp.route("/favicon.ico")
def favicon():
    response = send_from_directory(
        bp.root_path + "/static",
        "favicon.ico",
        mimetype="image/vnd.microsoft.icon",
    )
    response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    response.headers["Pragma"] = "no-cache"
    response.headers["Expires"] = "0"
    return response


@bp.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200
