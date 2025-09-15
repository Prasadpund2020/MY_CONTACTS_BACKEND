const { constants } = require('../constants');

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;

    switch (statusCode) {
        case constants.VALIDATION_ERROR: {
            res.json({
                title: "validation failed",
                stackTrace: err.stack,
                message: err.message,
            });
            break;
        }

        case constants.NOT_FOUND: {
            res.json({
                message: err.message,
                stackTrace: err.stack,
                title: "not found"
            });
            break;
        }

        case constants.FORBIDDEN: {
            res.json({
                message: err.message,
                stackTrace: err.stack,
                title: "forbidden"
            });
            break;
        }

        case constants.UNAUTHORIZED: {
            res.json({
                message: err.message,
                stackTrace: err.stack,
                title: "unauthorized"
            });
            break;
        }

        case constants.SERVER_ERROR: {
            res.json({
                message: err.message,
                stackTrace: err.stack,
                title: "SERVER ERROR"
            });
            break;
        }

        default:
            console.log("No Error, All Good");
            break;
    }
};

module.exports = errorHandler;
